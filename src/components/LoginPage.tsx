import { useState } from "react";

export const FIXED_USERNAME = "hazel";
export const FIXED_PASSWORD = "bsit3a";

interface LoginPageProps {
  onLoginSuccess: (username: string) => void;
}

export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      username.trim().toLowerCase() === FIXED_USERNAME &&
      password === FIXED_PASSWORD
    ) {
      setError("");
      onLoginSuccess(FIXED_USERNAME);
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div
      className="min-h-screen w-full grid grid-cols-1 md:grid-cols-2"
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--ink)",
      }}
    >
      {/* Left Accent Panel */}
      <div
        className="relative overflow-hidden p-8 md:p-14 lg:p-16 flex flex-col justify-between text-white"
        style={{
          background:
            "radial-gradient(circle at 12% 18%, rgba(94, 234, 212, 0.35), transparent 42%), radial-gradient(circle at 88% 82%, rgba(15, 118, 110, 0.65), transparent 50%), linear-gradient(150deg, #062e2c 0%, #0b4f4a 38%, #0f766e 68%, #134e4a 100%)",
        }}
      >
        {/* Decorative ambient orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-teal-300/25 blur-3xl login-float"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl login-float-delayed"
        />
        {/* Subtle grid overlay */}
        <div aria-hidden="true" className="login-grid pointer-events-none absolute inset-0" />

        <div className="relative z-10">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight mb-6">
            Simplify your exam review with{" "}
            <span className="relative inline-block">
              Studdle.
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 h-1 w-full rounded-full bg-gradient-to-r from-teal-200 via-white/80 to-transparent"
              />
            </span>
          </h2>
          <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-md font-medium">
            Practice with organized subject banks, topic filters, and instant
            explanations.
          </p>
        </div>

        <div className="relative z-10 mt-12 pt-7 border-t border-white/15 text-sm text-white/70 font-medium">
          Quizzes • Midterm • Finals
        </div>
      </div>

      {/* Right Login Form */}
      <div className="relative flex items-center justify-center px-6 py-12 md:px-12 lg:px-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 right-0 h-72 w-72 rounded-full opacity-60 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--accent-soft), transparent 70%)" }}
        />

        <div className="relative z-10 w-full max-w-xl mx-auto">
          <div className="rounded-3xl border p-8 sm:p-10 lg:p-12 shadow-[0_20px_60px_-20px_rgba(13,148,136,0.25)]"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="text-center mb-9">
              <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[var(--ink)] mb-2">
                Welcome Back
              </h1>
              <p className="text-base text-[var(--ink-muted)]">
                Please login to your account
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="relative">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--ink-faint)]"
                >
                  <path d="M20 21a8 8 0 0 0-16 0" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <input
                  id="login-username"
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                  className="w-full pl-12 pr-5 py-4 rounded-2xl border text-base transition-all duration-200 hover:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  style={{
                    backgroundColor: "var(--surface-hover)",
                    borderColor: "var(--border)",
                    color: "var(--ink)",
                  }}
                />
              </div>

              <div className="relative">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--ink-faint)]"
                >
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  className="w-full pl-12 pr-14 py-4 rounded-2xl border text-base transition-all duration-200 hover:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  style={{
                    backgroundColor: "var(--surface-hover)",
                    borderColor: "var(--border)",
                    color: "var(--ink)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer transition-colors"
                >
                  {showPassword ? (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-2.16 3.19" />
                      <path d="M6.61 6.61A17.6 17.6 0 0 0 2 12s3.5 7 10 7a10.4 10.4 0 0 0 5.39-1.61" />
                      <path d="M2 2l20 20" />
                    </svg>
                  ) : (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>

              {error && (
                <p className="text-sm font-medium" style={{ color: "var(--low)" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-4 px-5 rounded-2xl text-base font-semibold transition-all duration-200 cursor-pointer mt-3 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]"
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent-hover), var(--accent))",
                  color: "var(--accent-ink)",
                  boxShadow: "0 12px 28px -10px var(--accent)",
                }}
              >
                Login
              </button>

              <div className="flex items-center gap-4 pt-1">
                <span
                  className="h-px flex-1"
                  style={{ backgroundColor: "var(--border)" }}
                />
                <span className="text-xs font-medium text-[var(--ink-faint)]">
                  or
                </span>
                <span
                  className="h-px flex-1"
                  style={{ backgroundColor: "var(--border)" }}
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setError("");
                  onLoginSuccess(FIXED_USERNAME);
                }}
                className="w-full py-4 px-5 rounded-2xl text-base font-semibold flex items-center justify-center gap-3 border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:border-[var(--accent)] active:translate-y-0 active:scale-[0.99]"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  color: "var(--ink)",
                }}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                >
                  <path
                    fill="#4285F4"
                    d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.09 3.57-5.16 3.57-8.81z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.87-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.28a7.2 7.2 0 0 1 0-4.56V6.63H1.29a12 12 0 0 0 0 10.74l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.76c1.76 0 3.34.6 4.59 1.8l3.44-3.44C17.96 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.63l3.98 3.09C6.22 6.87 8.87 4.76 12 4.76z"
                  />
                </svg>
                Sign in with Google
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
