# 외부 API 연동 명세

**프로젝트:** AppPortfolio  
**작성일:** 2026-03-28  
**적용 단계:** 2단계 (지식창업)

---

## 1. 인증 — Supabase Auth

### 개요

| 항목 | 값 |
|------|-----|
| 서비스 | Supabase Authentication |
| 지원 방식 | 이메일/비밀번호, Google, Kakao |
| SDK | `@supabase/supabase-js` |
| 문서 | https://supabase.com/docs/guides/auth |

### 환경 변수

```env
NEXT_PUBLIC_SUPABASE_URL=https://[project-id].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[anon-key]
SUPABASE_SERVICE_ROLE_KEY=[service-role-key]  # 서버 전용
```

### 주요 API 호출

```typescript
// 클라이언트 초기화
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// 회원가입
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123',
});

// 로그인
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123',
});

// 소셜 로그인 (Google)
const { data, error } = await supabase.auth.signInWithOAuth({
  provider: 'google',
});

// 로그아웃
await supabase.auth.signOut();

// 현재 세션 확인
const { data: { session } } = await supabase.auth.getSession();
```

### Next.js 미들웨어 연동

```typescript
// middleware.ts
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // 보호된 경로 체크
  const protectedRoutes = ['/mypage', '/checkout', '/dashboard'];
  const isProtected = protectedRoutes.some(
    (route) => request.nextUrl.pathname.startsWith(route)
  );

  if (isProtected) {
    // 세션 확인 → 없으면 로그인 페이지로 리디렉트
  }
}
```

---

## 2. 결제 — 포트원 (Portone) v2

### 개요

| 항목 | 값 |
|------|-----|
| 서비스 | 포트원 (구 아임포트) |
| 버전 | V2 |
| PG사 | 토스페이먼츠, 카카오페이 |
| SDK | `@portone/browser-sdk` |
| 문서 | https://developers.portone.io/ |

### 환경 변수

```env
NEXT_PUBLIC_PORTONE_STORE_ID=[상점 ID]
PORTONE_API_SECRET=[API Secret]  # 서버 전용
```

### 결제 흐름

```mermaid
sequenceDiagram
    participant C as 클라이언트
    participant S as Next.js API Route
    participant P as 포트원
    participant PG as 토스페이먼츠/카카오페이
    participant DB as Supabase

    C->>S: 1. 주문 생성 요청
    S->>DB: 2. Order 레코드 생성 (status: pending)
    DB-->>S: orderId 반환
    S-->>C: orderId + 결제 정보

    C->>P: 3. PortOne.requestPayment() 호출
    P->>PG: 4. PG사 결제창 오픈
    PG-->>P: 5. 결제 완료/실패
    P-->>C: 6. paymentId 반환

    C->>S: 7. 결제 검증 요청 (paymentId)
    S->>P: 8. 결제 조회 API (서버→서버)
    P-->>S: 9. 결제 상세 정보
    S->>S: 10. 금액 검증 (DB 주문금액 == 실결제금액)
    S->>DB: 11. Order 상태 업데이트 (status: paid)
    S-->>C: 12. 결제 완료 응답
```

### 프론트엔드 — 결제 요청

```typescript
// app/checkout/[productId]/page.tsx
import PortOne from '@portone/browser-sdk/v2';

async function handlePayment(order: Order, product: Product) {
  const response = await PortOne.requestPayment({
    storeId: process.env.NEXT_PUBLIC_PORTONE_STORE_ID!,
    channelKey: 'channel-key-...',  // PG 채널 키
    paymentId: order.id,            // 주문 고유 ID
    orderName: product.title,
    totalAmount: product.price,
    currency: 'KRW',
    payMethod: 'CARD',              // 또는 'EASY_PAY'
    customer: {
      email: user.email,
      fullName: user.name,
    },
    redirectUrl: `${window.location.origin}/checkout/complete`,
  });

  if (response?.code) {
    // 에러 처리
    alert(`결제 실패: ${response.message}`);
    return;
  }

  // 서버에 결제 검증 요청
  await fetch('/api/payments/verify', {
    method: 'POST',
    body: JSON.stringify({ paymentId: order.id }),
  });
}
```

### 백엔드 — 결제 검증 API

```typescript
// app/api/payments/verify/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { paymentId } = await request.json();

  // 1. 포트원 API로 결제 정보 조회
  const paymentResponse = await fetch(
    `https://api.portone.io/v2/payments/${paymentId}`,
    {
      headers: {
        Authorization: `PortOne ${process.env.PORTONE_API_SECRET}`,
      },
    }
  );
  const payment = await paymentResponse.json();

  // 2. DB에서 주문 정보 조회
  const { data: order } = await supabase
    .from('orders')
    .select('*')
    .eq('id', paymentId)
    .single();

  // 3. 금액 검증
  if (payment.amount.total !== order.amount) {
    return NextResponse.json(
      { error: '결제 금액 불일치' },
      { status: 400 }
    );
  }

  // 4. 결제 상태 확인 및 DB 업데이트
  if (payment.status === 'PAID') {
    await supabase
      .from('orders')
      .update({
        status: 'paid',
        pg_transaction_id: payment.pgTxId,
        payment_method: payment.method?.type,
        paid_at: new Date().toISOString(),
      })
      .eq('id', paymentId);

    return NextResponse.json({ success: true });
  }

  return NextResponse.json(
    { error: '결제가 완료되지 않았습니다' },
    { status: 400 }
  );
}
```

### 웹훅 — 결제 상태 변경 알림

```typescript
// app/api/payments/webhook/route.ts
export async function POST(request: NextRequest) {
  const body = await request.json();

  // 포트원 웹훅 시그니처 검증
  // ...

  switch (body.type) {
    case 'Transaction.Paid':
      // 결제 완료 처리
      break;
    case 'Transaction.Cancelled':
      // 환불 처리
      break;
  }

  return NextResponse.json({ received: true });
}
```

---

## 3. API 라우트 구조 (Next.js App Router)

```
src/app/api/
├── auth/
│   ├── callback/route.ts       # OAuth 콜백
│   └── signup/route.ts         # 회원가입 후처리 (role 설정)
├── payments/
│   ├── create-order/route.ts   # 주문 생성
│   ├── verify/route.ts         # 결제 검증
│   └── webhook/route.ts        # 포트원 웹훅
├── products/
│   ├── route.ts                # GET: 목록 / POST: 등록
│   └── [id]/route.ts           # GET: 상세 / PUT: 수정 / DELETE: 삭제
├── orders/
│   ├── route.ts                # GET: 내 주문 목록
│   └── [id]/
│       ├── route.ts            # GET: 주문 상세
│       └── refund/route.ts     # POST: 환불 요청
└── matching/
    ├── requests/
    │   ├── route.ts            # GET: 공고 목록 / POST: 공고 등록
    │   └── [id]/route.ts       # GET/PUT/DELETE
    └── applications/
        ├── route.ts            # POST: 지원
        └── [id]/route.ts       # GET/PUT (상태 변경)
```

---

## 4. 에러 처리 전략

| 상황 | 처리 방법 |
|------|-----------|
| 네트워크 오류 | 재시도 안내 토스트 |
| 결제 금액 불일치 | 자동 환불 + 에러 로그 |
| 인증 만료 | 자동 토큰 갱신 → 실패 시 로그인 페이지 |
| PG사 장애 | 대체 결제 수단 표시 |
| 웹훅 실패 | 최대 3회 재시도 + 이메일 알림 |

---

## 5. 보안 체크리스트

- [ ] 결제 검증은 반드시 **서버 사이드**에서 수행
- [ ] `PORTONE_API_SECRET`은 서버 환경변수로만 관리
- [ ] 웹훅 시그니처 검증 필수
- [ ] Supabase RLS로 사용자별 데이터 접근 제한
- [ ] CSRF 보호 (Next.js 기본 제공)
- [ ] Rate limiting 적용 (결제 API)
