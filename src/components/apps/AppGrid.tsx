'use client';

import { useState } from 'react';
import { App, AppCategory } from '@/types';
import AppCard from './AppCard';

interface AppGridProps {
  apps: App[];
}

const categories: { key: 'all' | AppCategory; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'education', label: '교육' },
  { key: 'productivity', label: '생산성' },
  { key: 'health', label: '건강' },
  { key: 'finance', label: '금융' },
  { key: 'utility', label: '유틸' },
];

export default function AppGrid({ apps }: AppGridProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | AppCategory>('all');

  const filteredApps =
    activeCategory === 'all'
      ? apps
      : apps.filter((app) => app.category === activeCategory);

  return (
    <section id="apps" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            내가 만든 <span className="gradient-text">앱 모음</span>
          </h2>
          <p className="text-muted text-sm sm:text-base max-w-lg mx-auto">
            다양한 분야에서 직접 개발한 앱들을 카테고리별로 살펴보세요
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex gap-1 p-1 rounded-xl bg-surface border border-card-border">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.key
                    ? 'bg-accent text-white shadow-lg shadow-accent/25'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApps
            .sort((a, b) => a.order - b.order)
            .map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
        </div>

        {filteredApps.length === 0 && (
          <div className="text-center py-16 text-muted">
            <p className="text-lg">해당 카테고리의 앱이 없습니다</p>
          </div>
        )}
      </div>
    </section>
  );
}
