<p align="center">
  <img src="public/favicon.svg" alt="Studdle logo" width="80" height="80" />
</p>

<h1 align="center">Studdle</h1>

<p align="center">
  A focused exam reviewer for quizzes, midterms, and finals.
</p>

---

## About

Studdle is an offline-ready multiple-choice reviewer built for students. It organizes question banks by term and subject, supports topic filtering, and explains every answer so review sessions turn into actual learning.

## Features

- **Organized by term** — separate banks for Quizzes, Midterm, and Finals.
- **Subject and topic filters** — jump straight to the topics you need to review.
- **Instant explanations** — see why an answer is right or wrong.
- **Progress tracking** — scores and missed questions are saved locally.
- **Review missed questions** — retry only the items you got wrong.
- **Quiz options** — shuffle questions, set a question limit, and enable a timer.
- **Light and dark themes** — switch anytime.
- **Offline ready** — installable as a PWA for review anywhere.

## Tech Stack

- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) 4
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app)

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open the local URL printed by Vite (usually `http://localhost:5173`).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |

## Project Structure

```
src/
├── components/   # Pages and UI components
├── data/         # Subject and question banks
├── hooks/        # Progress, profiles, and persisted state
├── types/        # Shared TypeScript types
└── utils/        # Helpers such as sound effects
```

## Notes

- Progress is stored in the browser's local storage; nothing is sent to a server.
- Authentication is currently local and hardcoded in `src/components/LoginPage.tsx` for demo purposes.
