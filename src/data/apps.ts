import { App } from '@/types';

export const apps: App[] = [
  {
    id: 'workout-tracker',
    title: '운동 트래커',
    subtitle: '나만의 운동 기록을 관리하세요',
    description:
      '매일의 운동 루틴을 기록하고, 진행 상황을 시각적으로 확인할 수 있는 앱입니다. 운동 종류, 세트, 반복 횟수를 간편하게 입력하고 주간·월간 통계로 나의 성장을 추적하세요.',
    category: 'health',
    thumbnail: '/images/workout-tracker.png',
    images: ['/images/workout-tracker.png'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    storeLinks: {
      web: '#',
    },
    featured: true,
    order: 1,
    createdAt: '2025-01-15',
  },
  {
    id: 'budget-planner',
    title: '가계부 플래너',
    subtitle: '스마트한 지출 관리',
    description:
      '수입과 지출을 카테고리별로 관리하고, 월별 예산 목표를 세울 수 있는 가계부 앱입니다. 직관적인 차트와 그래프로 나의 소비 패턴을 한눈에 파악하세요.',
    category: 'finance',
    thumbnail: '/images/budget-planner.png',
    images: ['/images/budget-planner.png'],
    techStack: ['React', 'TypeScript', 'Chart.js'],
    storeLinks: {
      web: '#',
    },
    featured: true,
    order: 2,
    createdAt: '2025-03-10',
  },
  {
    id: 'study-timer',
    title: '집중 타이머',
    subtitle: '포모도로 기법으로 공부 효율 UP',
    description:
      '포모도로 테크닉을 기반으로 한 집중 타이머입니다. 25분 집중 → 5분 휴식 사이클을 반복하며 학습 시간을 자동으로 기록합니다. 하루 목표 설정과 통계 기능도 제공합니다.',
    category: 'education',
    thumbnail: '/images/study-timer.png',
    images: ['/images/study-timer.png'],
    techStack: ['Next.js', 'Tailwind CSS', 'Supabase'],
    storeLinks: {
      web: '#',
    },
    featured: false,
    order: 3,
    createdAt: '2025-05-20',
  },
  {
    id: 'habit-builder',
    title: '습관 빌더',
    subtitle: '좋은 습관을 만들어 보세요',
    description:
      '66일 습관 형성 이론을 기반으로, 매일 체크-인을 통해 새로운 습관을 만들어가는 앱입니다. 연속 달성일 트래킹, 리마인더 알림, 습관 카테고리 분류 기능을 제공합니다.',
    category: 'productivity',
    thumbnail: '/images/habit-builder.png',
    images: ['/images/habit-builder.png'],
    techStack: ['React Native', 'Firebase', 'TypeScript'],
    storeLinks: {
      web: '#',
      playStore: '#',
    },
    featured: true,
    order: 4,
    createdAt: '2025-07-01',
  },
  {
    id: 'recipe-book',
    title: '레시피 북',
    subtitle: '나만의 요리 레시피 저장소',
    description:
      '좋아하는 요리 레시피를 사진과 함께 저장하고, 재료 리스트와 조리 순서를 관리할 수 있습니다. 카테고리별 필터링과 검색 기능으로 원하는 레시피를 빠르게 찾아보세요.',
    category: 'utility',
    thumbnail: '/images/recipe-book.png',
    images: ['/images/recipe-book.png'],
    techStack: ['Vue.js', 'Node.js', 'MongoDB'],
    storeLinks: {
      web: '#',
      github: '#',
    },
    featured: false,
    order: 5,
    createdAt: '2025-09-12',
  },
  {
    id: 'language-flash',
    title: '단어 플래시',
    subtitle: '플래시카드로 외국어 마스터',
    description:
      '간격 반복 학습(Spaced Repetition) 알고리즘을 적용한 외국어 단어 암기 앱입니다. 영어, 일본어, 중국어 덱을 기본 제공하며, 나만의 커스텀 덱도 만들 수 있습니다.',
    category: 'education',
    thumbnail: '/images/language-flash.png',
    images: ['/images/language-flash.png'],
    techStack: ['Flutter', 'Dart', 'SQLite'],
    storeLinks: {
      appStore: '#',
      playStore: '#',
    },
    featured: false,
    order: 6,
    createdAt: '2025-11-05',
  },
];

export function getAppById(id: string): App | undefined {
  return apps.find((app) => app.id === id);
}

export function getFeaturedApps(): App[] {
  return apps.filter((app) => app.featured).sort((a, b) => a.order - b.order);
}

export function getAppsByCategory(category: App['category']): App[] {
  return apps.filter((app) => app.category === category);
}
