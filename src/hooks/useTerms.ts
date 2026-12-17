import { useCallback, useEffect, useState } from "react";

export interface AcademicTerm {
  id: string;
  year: string;
  semester: string;
}

const TERMS_STORAGE_KEY = "exam-review-terms";
const ACTIVE_TERM_KEY = "exam-review-active-term";

export const DEFAULT_TERM: AcademicTerm = {
  id: "3rd-year-1st-sem",
  year: "3rd Year",
  semester: "1st Semester",
};

function loadTerms(): AcademicTerm[] {
  try {
    const raw = localStorage.getItem(TERMS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AcademicTerm[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return [DEFAULT_TERM];
}

function loadActiveTermId(terms: AcademicTerm[]): string {
  try {
    const saved = localStorage.getItem(ACTIVE_TERM_KEY);
    if (saved && terms.some((t) => t.id === saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return terms[0]?.id ?? DEFAULT_TERM.id;
}

export function useTerms() {
  const [terms, setTerms] = useState<AcademicTerm[]>(loadTerms);
  const [activeTermId, setActiveTermId] = useState<string>(() =>
    loadActiveTermId(loadTerms())
  );

  useEffect(() => {
    try {
      localStorage.setItem(TERMS_STORAGE_KEY, JSON.stringify(terms));
    } catch {
      // ignore storage errors
    }
  }, [terms]);

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_TERM_KEY, activeTermId);
    } catch {
      // ignore storage errors
    }
  }, [activeTermId]);

  const activeTerm =
    terms.find((t) => t.id === activeTermId) ?? terms[0] ?? DEFAULT_TERM;

  const addTerm = useCallback(
    (year: string, semester: string) => {
      const trimmedYear = year.trim();
      const trimmedSemester = semester.trim();
      if (!trimmedYear || !trimmedSemester) return null;

      const existing = terms.find(
        (t) =>
          t.year.toLowerCase() === trimmedYear.toLowerCase() &&
          t.semester.toLowerCase() === trimmedSemester.toLowerCase()
      );
      if (existing) {
        setActiveTermId(existing.id);
        return existing;
      }

      const id = `${trimmedYear}-${trimmedSemester}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

      const newTerm: AcademicTerm = {
        id: id || `term-${Date.now()}`,
        year: trimmedYear,
        semester: trimmedSemester,
      };
      setTerms((prev) => [...prev, newTerm]);
      setActiveTermId(newTerm.id);
      return newTerm;
    },
    [terms]
  );

  const removeTerm = useCallback(
    (termId: string) => {
      if (termId === DEFAULT_TERM.id) return;
      setTerms((prev) => {
        const next = prev.filter((t) => t.id !== termId);
        if (activeTermId === termId) {
          setActiveTermId(next[0]?.id ?? DEFAULT_TERM.id);
        }
        return next;
      });
    },
    [activeTermId]
  );

  return {
    terms,
    activeTerm,
    activeTermId,
    selectTerm: setActiveTermId,
    addTerm,
    removeTerm,
  };
}
