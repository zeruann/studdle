---
name: unslop
description: Remove AI-generated fluff, generic UI clichés, over-engineered abstractions, and filler copy from code and interfaces. Use when the user asks to "unslop", clean up AI-looking UI/code, or make components look and read more natural and intentional.
---

# Unslop Skill

When asked to **unslop** a file, component, or feature, strip away generic AI-generated patterns and replace them with clean, intentional, human-written code and copy.

## 1. UI & Visual Design
- **Remove decorative clutter:** Strip unnecessary emojis, pulsing dots, generic "sparkles" (`✨`), and filler status badges (`RECOMMENDED`, `ACTIVE`, `COMPREHENSIVE`) unless they serve a real functional purpose.
- **Simplify layouts:** Remove redundant wrapper cards, nested borders, and excessive `shadow-xl` / `hover:-translate-y-1` gimmicks when a clean, flat, or subtle hover state works better.
- **Keep typography grounded:** Avoid overly dramatic marketing headlines ("What would you like to review today? • Self-Paced Learning Studio") in favor of direct, useful labels.

## 2. Copy & Microcopy
- **Cut filler text:** Replace verbose, peppy descriptions ("Choose a review mode that fits your energy. Switch anytime without losing your progress.") with concise, scannable text—or remove it if the UI is already self-explanatory.
- **Direct labels:** Use plain, natural wording ("Start", "3rd Year • 1st Sem", "0/7 completed") instead of hypey phrasing.

## 3. Code & Architecture
- **Delete dead/speculative code:** Remove unused props, commented-out blocks, and premature abstractions.
- **Flatten unnecessary indirection:** Inline trivial one-off helpers and avoid over-typing simple local state.
- **Preserve behavior:** Never break existing functionality, accessibility, or theme variables (`--bg`, `--surface`, `--ink`, `--accent`, etc.) while cleaning up.
