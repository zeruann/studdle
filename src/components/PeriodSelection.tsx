import { useState } from "react";
import type { ExamPeriod, Subject } from "../types/quiz";
import type { SubjectProgress } from "../hooks/useProgress";
import { DEFAULT_TERM, type AcademicTerm } from "../hooks/useTerms";

interface PeriodSelectionProps {
  terms: AcademicTerm[];
  activeTerm: AcademicTerm;
  canManageTerms?: boolean;
  onSelectTerm: (termId: string) => void;
  onAddTerm: (year: string, semester: string) => void;
  onRemoveTerm: (termId: string) => void;
  midtermSubjects: Subject[];
  finalsSubjects: Subject[];
  quizzesSubjects: Subject[];
  midtermProgress: Record<string, SubjectProgress>;
  finalsProgress: Record<string, SubjectProgress>;
  quizzesProgress: Record<string, SubjectProgress>;
  onSelectPeriod: (period: ExamPeriod) => void;
}

interface PeriodCardConfig {
  id: ExamPeriod;
  title: string;
  description: string;
  icon: string;
  badge: string;
  ctaLabel: string;
  featured?: boolean;
  subjectsCount: number;
  questionsCount: number;
  attemptedCount: number;
}

const YEAR_OPTIONS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
const SEMESTER_OPTIONS = ["1st Semester", "2nd Semester", "Summer"];

export default function PeriodSelection({
  terms,
  activeTerm,
  canManageTerms = true,
  onSelectTerm,
  onAddTerm,
  onRemoveTerm,
  midtermSubjects,
  finalsSubjects,
  quizzesSubjects,
  midtermProgress,
  finalsProgress,
  quizzesProgress,
  onSelectPeriod,
}: PeriodSelectionProps) {
  const [hasPickedTerm, setHasPickedTerm] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newYear, setNewYear] = useState("3rd Year");
  const [newSemester, setNewSemester] = useState("2nd Semester");

  const sumQuestions = (subjects: Subject[]) =>
    subjects.reduce((sum, s) => sum + s.questions.length, 0);

  const countAttempted = (
    subjects: Subject[],
    progress: Record<string, SubjectProgress>
  ) => subjects.filter((s) => progress[s.id]?.lastScorePercent != null).length;

  const periods: PeriodCardConfig[] = [
    {
      id: "quizzes",
      title: "Quizzes Review",
      description:
        "Bite-sized module exams, sub-quizzes, and targeted practice designed for fast feedback.",
      icon: "🎯",
      badge: "Recommended",
      ctaLabel: "Start Quizzes",
      featured: true,
      subjectsCount: quizzesSubjects.length,
      questionsCount: sumQuestions(quizzesSubjects),
      attemptedCount: countAttempted(quizzesSubjects, quizzesProgress),
    },
    {
      id: "midterm",
      title: "Midterm Review",
      description:
        "Full bank covering all midterm course objectives with options for topic filters.",
      icon: "📚",
      badge: "Comprehensive",
      ctaLabel: "Explore Midterm",
      subjectsCount: midtermSubjects.length,
      questionsCount: sumQuestions(midtermSubjects),
      attemptedCount: countAttempted(midtermSubjects, midtermProgress),
    },
    {
      id: "finals",
      title: "Finals Review",
      description:
        "Comprehensive final exam question banks and timed practice exam chunks.",
      icon: "🎓",
      badge: "Comprehensive",
      ctaLabel: "Explore Finals",
      subjectsCount: finalsSubjects.length,
      questionsCount: sumQuestions(finalsSubjects),
      attemptedCount: countAttempted(finalsSubjects, finalsProgress),
    },
  ];

  const totalQuestions = periods.reduce((sum, p) => sum + p.questionsCount, 0);
  const totalSubjects = periods.reduce((sum, p) => sum + p.subjectsCount, 0);
  const totalAttempted = periods.reduce((sum, p) => sum + p.attemptedCount, 0);

  const handleCreateTerm = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTerm(newYear, newSemester);
    setShowAddForm(false);
    setHasPickedTerm(true);
  };

  const handleSelectTermCard = (termId: string) => {
    onSelectTerm(termId);
    setHasPickedTerm(true);
  };

  // Step 1: Enlarged Year & Semester selection cards
  if (!hasPickedTerm) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span
              className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--accent)",
                color: "var(--accent)",
              }}
            >
              BSIT • Academic Terms
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: "var(--ink-muted)" }}
            >
              • Self-Paced Learning Studio
            </span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--ink)] tracking-tight mb-2">
                Select your Year & Semester
              </h1>
              <p className="text-base text-[var(--ink-muted)] max-w-xl leading-relaxed">
                Pick a term to open its Quizzes, Midterm, and Finals review banks, or add a new semester.
              </p>
            </div>

            {canManageTerms && (
              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="text-xs font-bold px-4 py-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                style={{
                  backgroundColor: showAddForm ? "var(--surface-hover)" : "var(--accent)",
                  borderColor: showAddForm ? "var(--border)" : "var(--accent)",
                  color: showAddForm ? "var(--ink)" : "var(--accent-ink)",
                }}
              >
                <span>{showAddForm ? "✕ Cancel" : "+ Add Year & Semester"}</span>
              </button>
            )}
          </div>
        </div>

        {canManageTerms && showAddForm && (
          <form
            onSubmit={handleCreateTerm}
            className="mb-6 p-5 rounded-2xl border-2 flex flex-wrap items-end gap-4 shadow-sm"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--accent)",
            }}
          >
            <div className="flex-1 min-w-[160px]">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                Year Level
              </label>
              <select
                value={newYear}
                onChange={(e) => setNewYear(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "var(--border)",
                  color: "var(--ink)",
                }}
              >
                {YEAR_OPTIONS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1 min-w-[180px]">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                Semester
              </label>
              <select
                value={newSemester}
                onChange={(e) => setNewSemester(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "var(--border)",
                  color: "var(--ink)",
                }}
              >
                {SEMESTER_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              Add Term
            </button>
          </form>
        )}

        {/* Enlarged Year & Semester Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {terms.map((term) => {
            const isDefault = term.id === DEFAULT_TERM.id;

            return (
              <div
                key={term.id}
                className={`relative rounded-2xl border-2 transition-all duration-200 flex flex-col justify-between group shadow-sm hover:shadow-xl hover:-translate-y-1 bg-[var(--surface)] hover:bg-[var(--surface-hover)] ${isDefault
                  ? "border-[var(--accent)]"
                  : "border-[var(--border)] hover:border-[var(--accent)]"
                  }`}
              >
                {!isDefault && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveTerm(term.id);
                    }}
                    title={`Remove ${term.year} • ${term.semester}`}
                    aria-label={`Remove ${term.year} ${term.semester}`}
                    className="absolute top-4 right-4 w-7 h-7 rounded-lg flex items-center justify-center text-xs text-[var(--ink-faint)] hover:text-[var(--low)] hover:bg-[var(--low-soft)] transition-colors cursor-pointer z-10"
                  >
                    ✕
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleSelectTermCard(term.id)}
                  className="w-full h-full text-left p-6 flex flex-col justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--accent)] rounded-2xl"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="text-3xl p-3 rounded-xl transition-transform duration-200 group-hover:scale-105"
                        style={{
                          backgroundColor: isDefault
                            ? "var(--accent-soft)"
                            : "var(--surface-hover)",
                        }}
                        aria-hidden="true"
                      >
                        {isDefault ? "📖" : "📁"}
                      </span>
                      {isDefault && (
                        <span
                          className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full"
                          style={{
                            backgroundColor: "var(--accent)",
                            color: "var(--accent-ink)",
                          }}
                        >
                          Active
                        </span>
                      )}
                    </div>

                    <h2 className="text-2xl font-extrabold tracking-tight text-[var(--ink)] mb-1">
                      {term.year}
                    </h2>
                    <p className="text-sm font-semibold text-[var(--ink-muted)] mb-6">
                      {term.semester}
                    </p>
                  </div>

                  <div
                    className="pt-4 border-t w-full flex items-center justify-between text-sm font-bold"
                    style={{
                      borderColor: "var(--border)",
                      color: isDefault ? "var(--accent)" : "var(--ink)",
                    }}
                  >
                    <span>Open Review Modes</span>
                    <span
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Step 2: Review Mode Cards (shown only after clicking a Year & Semester)
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <button
            type="button"
            onClick={() => setHasPickedTerm(false)}
            className="text-xs font-bold px-3.5 py-2 rounded-xl border transition-all cursor-pointer inline-flex items-center gap-1.5 hover:border-[var(--accent)]"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--ink)",
            }}
          >
            <span>←</span>
            <span>Change Year & Semester</span>
          </button>

          <span
            className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--accent)",
              color: "var(--accent)",
            }}
          >
            BSIT • {activeTerm.year} • {activeTerm.semester}
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--ink)] tracking-tight mb-2.5">
          What would you like to review today?
        </h1>
        <p className="text-base text-[var(--ink-muted)] max-w-2xl leading-relaxed mb-5">
          Choose a review mode that fits your energy. Switch anytime without losing your progress.
        </p>

        {/* Quick Overview Strip */}
        <div
          className="inline-flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 rounded-xl border text-xs font-semibold"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--ink-muted)",
          }}
        >
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span>
              <strong className="text-[var(--ink)]">
                {totalQuestions.toLocaleString()}
              </strong>{" "}
              total questions
            </span>
          </div>
          <span className="text-[var(--border)]" aria-hidden="true">
            |
          </span>
          <div>
            <strong className="text-[var(--ink)]">{totalAttempted}</strong> of{" "}
            <strong className="text-[var(--ink)]">{totalSubjects}</strong>{" "}
            subject banks attempted
          </div>
        </div>
      </div>

      {/* Period Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {periods.map((period) => {
          const progressPercent =
            period.subjectsCount > 0
              ? Math.round((period.attemptedCount / period.subjectsCount) * 100)
              : 0;
          const subjectLabel =
            period.subjectsCount === 1
              ? "1 subject"
              : `${period.subjectsCount} subjects`;

          return (
            <button
              key={period.id}
              type="button"
              onClick={() => onSelectPeriod(period.id)}
              className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-200 flex flex-col justify-between group focus:outline-none focus:ring-2 focus:ring-[var(--accent)] active-press shadow-sm hover:shadow-xl hover:-translate-y-1 bg-[var(--surface)] hover:bg-[var(--surface-hover)] ${period.featured
                ? "border-[var(--accent)]"
                : "border-[var(--border)] hover:border-[var(--accent)]"
                }`}
              style={{ color: "var(--ink)" }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="text-3xl p-2.5 rounded-xl transition-transform duration-200 group-hover:scale-105"
                    style={{
                      backgroundColor: period.featured
                        ? "var(--accent-soft)"
                        : "var(--surface-hover)",
                    }}
                    aria-hidden="true"
                  >
                    {period.icon}
                  </span>
                  <span
                    className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full ${period.featured ? "" : "border"
                      }`}
                    style={
                      period.featured
                        ? {
                          backgroundColor: "var(--accent)",
                          color: "var(--accent-ink)",
                        }
                        : {
                          backgroundColor: "var(--surface-hover)",
                          borderColor: "var(--border)",
                          color: "var(--ink-muted)",
                        }
                    }
                  >
                    {period.badge}
                  </span>
                </div>

                <h2 className="text-xl font-bold tracking-tight mb-1.5 text-[var(--ink)]">
                  {period.title}
                </h2>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-6">
                  {period.description}
                </p>
              </div>

              <div
                className="pt-4 border-t w-full"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] mb-2.5 font-semibold">
                  <span>{subjectLabel}</span>
                  <span>{period.questionsCount.toLocaleString()} questions</span>
                </div>

                {/* Progress Bar */}
                <div
                  className="w-full h-1.5 rounded-full overflow-hidden mb-2.5"
                  style={{ backgroundColor: "var(--border-subtle)" }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${progressPercent}%`,
                      backgroundColor: "var(--accent)",
                    }}
                  />
                </div>

                {period.attemptedCount > 0 ? (
                  <div
                    className="text-xs font-bold mb-3.5 flex items-center gap-1.5"
                    style={{ color: "var(--accent)" }}
                  >
                    <span>{period.featured ? "⚡" : "✓"}</span>
                    <span>
                      {period.attemptedCount} of {period.subjectsCount} attempted
                    </span>
                  </div>
                ) : (
                  <div className="text-xs text-[var(--ink-faint)] mb-3.5 font-medium">
                    Not yet attempted • Start fresh
                  </div>
                )}

                <div
                  className={`w-full py-2.5 px-4 rounded-xl text-center font-bold text-sm transition-all flex items-center justify-center gap-2 ${period.featured
                    ? ""
                    : "border group-hover:border-[var(--accent)]"
                    }`}
                  style={
                    period.featured
                      ? {
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-ink)",
                      }
                      : {
                        backgroundColor: "var(--surface-hover)",
                        borderColor: "var(--border)",
                        color: "var(--ink)",
                      }
                  }
                >
                  <span>{period.ctaLabel}</span>
                  <span
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
