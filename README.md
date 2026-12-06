# Interview Revise

A tiny, mobile-first app to revise the core theory **Subjects** every tech interview tests. Scroll through Interview Questions, bookmark the tough ones, and watch the progress bar fill.

Subjects today: DBMS, OS, OOP, CN. Counts come from the content files in `backend/data/`.

**Live Demo:** https://revisegram-temp.vercel.app/

## Pages

1. **Home**: a colour Panel per Subject with its question count and a Viewed percentage.
2. **Subject page**: a Subject header with a progress bar, then one Interview Question at a time. Scroll or tap **Next Question**. "Show Answer" reveals the answer and the bookmark icon saves it.
3. **Profile**: a Bookmarks Panel. It opens a list of saved questions (subject tag, question, remove icon, "Clear All Bookmarks"). Tap a row to read it in the same question feed.

## Tech Stack

React (Vite) · FastAPI · SQLite (plain `sqlite3`, no ORM)

## Project Structure

```
backend/
  app/
    main.py              # App setup, wires the router
    database.py          # SQLite connection
    schemas.py           # Subject, InterviewQuestion
    routers/questions.py # HTTP only
    services/question_service.py   # Business logic
    repositories/
      base.py            # QuestionRepository (read), QuestionWriter (seed)
      sqlite_repo.py
  data/                  # dbms.json, os.json, oop.json, cn.json
  seed.py                # Validates and loads JSON into SQLite (safe to re-run)
  tests/
frontend/src/
  api/client.js          # All fetch calls
  state/                 # bookmarks.js, viewed.js (localStorage)
  theme.js               # Colour set per Subject
  hooks/                 # useQuestions, useBookmarks, useViewed, useRemote
  components/            # InterviewQuestionView, QuestionFeed, ProgressBar, BookmarkButton, Panel, NavBar, Message, icons
  pages/                 # Home, SubjectPage, Profile, BookmarksPage
  App.jsx
UBIQUITOUS_LANGUAGE.md   # Naming rules
TESTING.md
```

## Getting Started

```bash
cd backend && pip install -r requirements.txt
python seed.py                    # creates app.db from data/*.json
uvicorn app.main:app --reload     # http://localhost:8000

cd frontend && npm install && npm run dev   # http://localhost:5173
```

## Adding or Editing Content

Each file in `backend/data/` is one Subject: `slug`, `name`, `order`, and a list of Interview Questions with a **stable `id`** (for example `os-01`). Run `python seed.py` afterwards. A new Subject is just a new file, with no code change.
Never reuse or renumber an `id`: Bookmarks are stored by id.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/subjects` | Subjects with question counts |
| GET | `/api/questions?subject=os` | All Interview Questions of a Subject, in order |
| GET | `/api/questions?ids=os-01,cn-02` | Those Interview Questions (used for Bookmarks) |

## Database

| Table | Columns |
|---|---|
| `subjects` | `slug` (PK), `name`, `position` |
| `questions` | `id` (PK), `subject`, `question`, `answer`, `position` |

Bookmarks and Viewed progress are **not** in the database. They live in the browser's `localStorage`, so each Student has their own without accounts.

## SOLID

| Principle | How it is applied |
|---|---|
| Single Responsibility | Router = HTTP, service = logic, repository = SQLite. Frontend: `api/` fetches, `state/` stores, components each do one job. |
| Open/Closed | New Subject = new JSON file. |
| Liskov | The tests run the same checks against an in-memory repository and the SQLite one. |
| Interface Segregation | `QuestionRepository` (read) and `QuestionWriter` (seed) are separate. Hooks are split by concern. |
| Dependency Inversion | The service depends on `QuestionRepository`. The SQLite one is injected with FastAPI `Depends`. |

## Deliberate differences from the first spec

- **Bookmarks in the browser**, not the server (no accounts, so a server list would be shared by everyone).
- **Progress means Viewed, kept in the browser.** Reaching an Interview Question in a Subject marks it Viewed automatically, and Subject bars show `Viewed ÷ total` (while the Bookmarks feed bar shows your position in the saved list). The full spec defines Viewed for Topic Sheets and counts Revised Topics, so this is a stand-in until Topics and Revised exist.
- **Left out of the design mockup:** avatar and name, search, filters, and the chat and bell tabs (no accounts or those features yet).
- **Look:** Plus Jakarta Sans from Google Fonts (falls back to the system font offline). Subject colours live in `frontend/src/theme.js`.
- **No Topics yet.** The full spec defines Topic, Topic Sheet and Revision Card. This version is a flat list of Interview Questions per Subject.

## Naming

All names follow `UBIQUITOUS_LANGUAGE.md`. UI boxes are `Panel`; only Revision Cards may be called cards, so nothing here is named `*Card`.

## Testing

See [TESTING.md](./TESTING.md).
