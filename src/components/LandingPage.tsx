interface LandingPageProps {
  onContinueToLogin: () => void;
}

export default function LandingPage({ onContinueToLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col justify-between px-4 py-8 max-w-4xl mx-auto">
      <header className="flex items-center justify-between">
        <span className="text-lg font-bold tracking-tight text-[var(--ink)]">
          Studdle
        </span>
        <button
          type="button"
          onClick={onContinueToLogin}
          className="px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer hover:border-[var(--accent)]"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--ink)",
          }}
        >
          Sign in
        </button>
      </header>

      <main className="my-16">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-3">
          Exam Reviewer
        </p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--ink)] mb-4 max-w-2xl">
          Review smarter for quizzes, midterms, and finals.
        </h1>
        <p className="text-base text-[var(--ink-muted)] max-w-xl leading-relaxed mb-8">
          Practice with organized subject banks, topic filters, and instant explanations—all in one place.
        </p>

        <button
          type="button"
          onClick={onContinueToLogin}
          className="px-6 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-ink)",
          }}
        >
          Get Started →
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14">
          <div
            className="p-5 rounded-xl border"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <h2 className="text-sm font-bold text-[var(--ink)] mb-1">
              Structured by Term
            </h2>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              Separate banks for Quizzes, Midterm, and Finals.
            </p>
          </div>

          <div
            className="p-5 rounded-xl border"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <h2 className="text-sm font-bold text-[var(--ink)] mb-1">
              Track Mistakes
            </h2>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              Saves your scores and missed questions locally.
            </p>
          </div>

          <div
            className="p-5 rounded-xl border"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <h2 className="text-sm font-bold text-[var(--ink)] mb-1">
              Offline Ready
            </h2>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              Installable as a PWA so you can review anywhere.
            </p>
          </div>
        </div>
      </main>

      <footer className="text-xs text-[var(--ink-faint)]">
        Studdle
      </footer>
    </div>
  );
}
