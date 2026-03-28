import { apps } from '@/data/apps';
import AppGrid from '@/components/apps/AppGrid';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-gradient dot-pattern relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center max-w-3xl mx-auto">
            {/* Top badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-card-border bg-surface px-4 py-1.5 text-xs font-medium text-muted mb-8 badge-glow">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
              포트폴리오 사이트 오픈
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
              아이디어를 현실로<br />
              <span className="gradient-text">앱으로 만듭니다</span>
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed mb-10 max-w-xl mx-auto">
              교육, 생산성, 건강 등 다양한 분야에서 직접 기획하고 개발한 앱들을 소개합니다.
              각 프로젝트의 기술 스택과 개발 과정을 확인해 보세요.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#apps"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 hover:bg-accent-light transition-all duration-200 hover:shadow-accent/40 hover:shadow-xl"
              >
                앱 둘러보기
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 5.25 7.5 7.5 7.5-7.5m-15 6 7.5 7.5 7.5-7.5" />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-card-border bg-surface px-6 py-3 text-sm font-medium text-muted hover:text-foreground hover:border-accent/40 transition-all duration-200"
              >
                연락하기
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-3 gap-4 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-accent">{apps.length}</div>
              <div className="text-xs text-muted mt-1">개발한 앱</div>
            </div>
            <div className="text-center border-x border-card-border">
              <div className="text-2xl sm:text-3xl font-bold text-accent">
                {new Set(apps.map((a) => a.category)).size}
              </div>
              <div className="text-xs text-muted mt-1">분야</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-accent">
                {new Set(apps.flatMap((a) => a.techStack)).size}+
              </div>
              <div className="text-xs text-muted mt-1">기술 스택</div>
            </div>
          </div>
        </div>
      </section>

      {/* App Grid Section */}
      <AppGrid apps={apps} />
    </>
  );
}
