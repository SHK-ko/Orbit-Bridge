// ============================================================
// 데이터 타입 정의 — 전체 확장 계획 반영
// 현재 MVP에서는 App 타입만 사용하지만,
// Supabase·포트원 연동 시 나머지 타입을 활성화합니다.
// ============================================================

// ─── 사용자 ────────────────────────────────────────────────

export type UserRole = 'admin' | 'user' | 'instructor' | 'institution';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  createdAt: string;   // ISO 8601
  updatedAt?: string;
}

// ─── 앱 포트폴리오 (MVP 핵심) ──────────────────────────────

export type AppCategory =
  | 'education'
  | 'productivity'
  | 'health'
  | 'finance'
  | 'entertainment'
  | 'social'
  | 'utility'
  | 'other';

export interface AppStoreLinks {
  web?: string;
  appStore?: string;
  playStore?: string;
  github?: string;
}

export interface App {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: AppCategory;
  thumbnail: string;       // 대표 이미지 URL
  images: string[];        // 스크린샷 갤러리
  techStack: string[];
  storeLinks: AppStoreLinks;
  featured: boolean;
  order: number;
  createdAt: string;
  updatedAt?: string;
}

// ─── 상품 (2단계: 강의/컨설팅) ─────────────────────────────

export type ProductType = 'lecture' | 'consulting';

export interface Product {
  id: string;
  title: string;
  description: string;
  type: ProductType;
  price: number;           // 원(KRW) 단위
  currency: string;        // 'KRW'
  instructorId: string;    // User.id 참조
  thumbnailUrl?: string;
  duration?: number;       // 분 단위
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

// ─── 주문/결제 (2단계: 포트원 연동) ────────────────────────

export type OrderStatus = 'pending' | 'paid' | 'cancelled' | 'refunded';
export type PaymentMethod = 'card' | 'kakao' | 'toss' | 'bank_transfer';

export interface Order {
  id: string;
  userId: string;          // User.id
  productId: string;       // Product.id
  amount: number;
  currency: string;
  status: OrderStatus;
  paymentMethod?: PaymentMethod;
  pgTransactionId?: string; // 포트원 트랜잭션 ID
  paidAt?: string;
  createdAt: string;
  updatedAt?: string;
}

// ─── 매칭 (3단계: 강사-기관 마켓플레이스) ──────────────────

export type MatchingRequestStatus = 'open' | 'in_progress' | 'closed' | 'cancelled';
export type MatchingApplicationStatus = 'applied' | 'accepted' | 'rejected' | 'withdrawn';

export interface MatchingRequest {
  id: string;
  institutionId: string;   // User.id (role: institution)
  title: string;
  description: string;
  category: AppCategory;
  budget?: number;
  deadline?: string;
  status: MatchingRequestStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface MatchingApplication {
  id: string;
  requestId: string;       // MatchingRequest.id
  instructorId: string;    // User.id (role: instructor)
  message: string;
  proposedBudget?: number;
  status: MatchingApplicationStatus;
  createdAt: string;
  updatedAt?: string;
}
