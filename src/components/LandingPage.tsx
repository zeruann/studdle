interface LandingPageProps {
  onContinueToLogin: () => void;
}

const FEATURES = [
  {
    title: "Structured by term",
    description:
      "Separate banks for Quizzes, Midterm, and Finals so you always know what you're reviewing for.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 4v16" />
      </>
    ),
  },
  {
    title: "Track mistakes",
    description:
      "Your scores and missed questions are saved locally so you can focus on weak spots.",
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 3 3 5-6" />
      </>
    ),
  },
  {
    title: "Offline ready",
    description:
      "Installable as a PWA, so you can keep reviewing anywhere without a connection.",
    icon: (
      <>
        <path d="M12 3v12" />
        <path d="M7 10l5 5 5-5" />
        <path d="M4 19h16" />
      </>
    ),
  },
];

export default function LandingPage({ onContinueToLogin }: LandingPageProps) {
  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-32 h-[32rem] w-[32rem] rounded-full blur-3xl opacity-70"
        style={{
          background:
            "radial-gradient(circle, var(--accent-soft), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-50"
        style={{
          background:
            "radial-gradient(circle, var(--accent-soft), transparent 70%)",
        }}
      />
      <div aria-hidden="true" className="landing-grid pointer-events-none absolute inset-0" />

      <header className="relative z-10 w-full max-w-6xl mx-auto px-6 py-6 md:py-8 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-extrabold"
            style={{
              background: "linear-gradient(140deg, var(--accent-hover), var(--accent))",
              color: "var(--accent-ink)",
              boxShadow: "0 8px 18px -8px var(--accent)",
            }}
          >
            S
          </span>
          <span className="font-heading text-xl font-extrabold tracking-tight text-[var(--ink)]">
            Studdle
          </span>
        </div>
        <button
          type="button"
          onClick={onContinueToLogin}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 cursor-pointer hover:border-[var(--accent)] hover:-translate-y-0.5 active:translate-y-0"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--ink)",
          }}
        >
          Sign in
        </button>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-6 py-12 md:py-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-16 items-center">
        <section>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-5">
            Exam Reviewer
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-[var(--ink)] mb-6">
            Review{" "}
            <span className="relative inline-block">
              smarter
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full opacity-80"
                style={{
                  background:
                    "linear-gradient(90deg, var(--accent-hover), transparent)",
                }}
              />
            </span>{" "}
            for quizzes, midterms, and finals.
          </h1>
          <p className="text-base md:text-lg text-[var(--ink-muted)] max-w-xl leading-relaxed mb-9">
            Practice with organized subject banks, topic filters, and instant
            explanations—all in one place.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onContinueToLogin}
              className="px-7 py-4 rounded-2xl text-base font-semibold transition-all duration-200 cursor-pointer hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-hover), var(--accent))",
                color: "var(--accent-ink)",
                boxShadow: "0 14px 28px -12px var(--accent)",
              }}
            >
              Get Started →
            </button>
            <button
              type="button"
              onClick={onContinueToLogin}
              className="px-5 py-4 rounded-2xl text-base font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              I already have an account
            </button>
          </div>
        </section>

        {/* Product preview */}
        <section aria-hidden="true" className="relative hidden sm:block">
          <div
            className="absolute -inset-6 rounded-[2rem] blur-2xl opacity-60"
            style={{
              background:
                "linear-gradient(135deg, var(--accent-soft), transparent 70%)",
            }}
          />
          <div
            className="relative rounded-3xl border p-6 md:p-7 shadow-[0_24px_60px_-24px_rgba(13,148,136,0.35)]"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs font-semibold text-[var(--ink-muted)]">
                Midterm · Networking 2
              </span>
              <span className="text-xs font-medium text-[var(--ink-faint)]">
                Question 4 of 20
              </span>
            </div>

            <div
              className="h-2 w-full rounded-full overflow-hidden mb-6"
              style={{ backgroundColor: "var(--surface-hover)" }}
            >
              <div
                className="h-full w-1/5 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, var(--accent-hover), var(--accent))",
                }}
              />
            </div>

            <p className="font-heading text-lg font-bold text-[var(--ink)] leading-snug mb-4">
              Which layer of the OSI model is responsible for logical addressing
              and routing?
            </p>

            <div className="space-y-2.5">
              {["Data Link Layer", "Network Layer", "Transport Layer"].map(
                (option, index) => (
                  <div
                    key={option}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition-colors"
                    style={
                      index === 1
                        ? {
                            backgroundColor: "var(--accent-soft)",
                            borderColor: "var(--accent)",
                            color: "var(--ink)",
                          }
                        : {
                            backgroundColor: "var(--surface-hover)",
                            borderColor: "var(--border)",
                            color: "var(--ink-muted)",
                          }
                    }
                  >
                    <span
                      className="w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold"
                      style={{
                        borderColor:
                          index === 1 ? "var(--accent)" : "var(--border)",
                      }}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>
                    {option}
                  </div>
                )
              )}
            </div>

            <div
              className="mt-5 pt-5 border-t flex items-center justify-between text-xs"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="font-semibold text-[var(--accent)]">
                Instant explanation
              </span>
              <span className="text-[var(--ink-faint)] font-medium">
                Progress saved locally
              </span>
            </div>
          </div>
        </section>
      </main>

      <section className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <span
                className="inline-flex w-10 h-10 rounded-xl items-center justify-center mb-4"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  {feature.icon}
                </svg>
              </span>
              <h2 className="font-heading text-base font-bold text-[var(--ink)] mb-1.5">
                {feature.title}
              </h2>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 w-full max-w-6xl mx-auto px-6 py-6">
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t text-xs text-[var(--ink-faint)]"
          style={{ borderColor: "var(--border)" }}
        >
          <span>Studdle</span>
          <span>Quizzes • Midterm • Finals</span>
        </div>
      </footer>
    </div>
  );
}
