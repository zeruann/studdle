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
        backgroundColor: "var(--surface)",
        color: "var(--ink)",
      }}
    >
      {/* Left Accent Panel */}
      <div
        className="p-8 md:p-14 flex flex-col justify-between text-white"
        style={{
          background:
            "linear-gradient(145deg, var(--accent) 0%, var(--accent-hover) 100%)",
        }}
      >
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight tracking-tight mb-4">
              Simplify your exam review with{" "}
              <span className="underline decoration-white/60 decoration-2 underline-offset-8">
                Studdle.
              </span>
            </h2>
            <p className="text-sm text-white/85 leading-relaxed max-w-xs">
              Practice with organized subject banks, topic filters, and instant explanations.
            </p>
          </div>

          <div className="mt-10 pt-6 border-t border-white/20 text-xs text-white/80 font-medium">
            Quizzes • Midterm • Finals
          </div>
        </div>

        {/* Right Login Form */}
        <div className="flex flex-col justify-center px-6 py-10 md:px-16 max-w-md w-full mx-auto">
          <div className="flex items-center justify-center gap-2.5 mb-6">
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-extrabold"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              S
            </span>
            <span className="text-lg font-bold tracking-tight text-[var(--ink)]">
              Studdle
            </span>
          </div>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ink)] mb-1">
              Welcome Back
            </h1>
            <p className="text-xs text-[var(--ink-muted)]">
              Please login to your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <input
                id="login-username"
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
                className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                style={{
                  backgroundColor: "var(--surface-hover)",
                  borderColor: "var(--border)",
                  color: "var(--ink)",
                }}
              />
            </div>

            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                className="w-full px-4 py-3 pr-11 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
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
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {error && (
              <p className="text-xs font-medium" style={{ color: "var(--low)" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer mt-2"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              Login
            </button>
          </form>
        </div>
    </div>
  );
}
