import Link from 'next/link';
import { App } from '@/types';
import Badge from '@/components/ui/Badge';

interface AppCardProps {
  app: App;
}

export default function AppCard({ app }: AppCardProps) {
  return (
    <Link href={`/apps/${app.id}`} className="group block">
      <article className="glass-card rounded-2xl overflow-hidden h-full flex flex-col">
        {/* Thumbnail */}
        <div className="relative aspect-[16/10] bg-gradient-to-br from-accent/10 to-cyan-500/10 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-5xl opacity-60 group-hover:scale-110 transition-transform duration-500">
              {getCategoryEmoji(app.category)}
            </div>
          </div>
          {app.featured && (
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/90 px-2 py-0.5 text-[10px] font-semibold text-white shadow-lg">
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Featured
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-base font-bold group-hover:text-accent transition-colors">
              {app.title}
            </h3>
            <Badge category={app.category} />
          </div>

          <p className="text-sm text-muted mb-4 line-clamp-2 leading-relaxed">
            {app.subtitle}
          </p>

          {/* Tech Stack */}
          <div className="mt-auto flex flex-wrap gap-1.5">
            {app.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-surface px-2 py-0.5 text-[11px] text-muted border border-card-border font-mono"
              >
                {tech}
              </span>
            ))}
            {app.techStack.length > 3 && (
              <span className="rounded-md bg-surface px-2 py-0.5 text-[11px] text-muted border border-card-border">
                +{app.techStack.length - 3}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

function getCategoryEmoji(category: App['category']): string {
  const emojis: Record<App['category'], string> = {
    education: '📚',
    productivity: '⚡',
    health: '💪',
    finance: '💰',
    entertainment: '🎮',
    social: '💬',
    utility: '🛠️',
    other: '📦',
  };
  return emojis[category];
}
