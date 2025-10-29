# Exam UI (Vite + React)

This is a small React + Vite scaffold implementing a responsive two-column exam/quiz interface based on the provided screenshot and description.

Features

- Left sidebar (25%): countdown timer ("Thời gian còn lại"), 7x5 grid of question numbers (1-30), navigation buttons, Submit/Minimize buttons and a save link.
- Right main (75%): top bar with icons, email and timestamp, stacked multiple-choice question cards with bookmark star icons.
- Simple CSS-only layout (no extra libs) for easy local install.

Quick start (Windows PowerShell)

1. Open PowerShell in this project folder (d:\FPT_University\CloneSEB)
2. Install dependencies:

```powershell
npm install
```

3. Start dev server:

```powershell
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

Notes

- This scaffold is intentionally minimal so you can extend it (routing, state persistence, backend submission).
- If you want nicer icons, add an icon library (Font Awesome, Heroicons) or replace the emoji placeholders.

Next steps (suggested)

- Persist answers/bookmarks to localStorage.
- Add question navigation logic (scrolling to question, load all 30 question data).
- Add tests and linting.
