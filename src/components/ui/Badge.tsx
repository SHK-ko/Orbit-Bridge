import { AppCategory } from '@/types';

const categoryConfig: Record<AppCategory, { label: string; color: string }> = {
  education: { label: '교육', color: 'bg-blue-500/15 text-blue-400 border-blue-500/20' },
  productivity: { label: '생산성', color: 'bg-green-500/15 text-green-400 border-green-500/20' },
  health: { label: '건강', color: 'bg-rose-500/15 text-rose-400 border-rose-500/20' },
  finance: { label: '금융', color: 'bg-amber-500/15 text-amber-400 border-amber-500/20' },
  entertainment: { label: '엔터', color: 'bg-purple-500/15 text-purple-400 border-purple-500/20' },
  social: { label: '소셜', color: 'bg-pink-500/15 text-pink-400 border-pink-500/20' },
  utility: { label: '유틸', color: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20' },
  other: { label: '기타', color: 'bg-gray-500/15 text-gray-400 border-gray-500/20' },
};

interface BadgeProps {
  category: AppCategory;
  size?: 'sm' | 'md';
}

export default function Badge({ category, size = 'sm' }: BadgeProps) {
  const config = categoryConfig[category];
  const sizeClass = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium tracking-wide uppercase ${config.color} ${sizeClass}`}
    >
      {config.label}
    </span>
  );
}
