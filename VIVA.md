# Viva Preparation Guide — Interview Revise (ReviseGram)

## 1. Project Overview
**Interview Revise** is a mobile-first web application designed for students preparing for technical placements in the final hours before an interview or Online Assessment (OA). It organizes core computer science **Subjects** (DBMS, OS, OOP, CN) into focused **Interview Questions** with toggleable model answers, browser-persisted **Bookmarks**, and **Viewed** progress tracking.

- **Frontend:** React 18 (Vite) with plain CSS (`index.css`)
- **Backend:** FastAPI (Python) with Pydantic schemas
- **Database:** SQLite via Python's built-in `sqlite3` (no ORM)
- **Testing:** `pytest` + FastAPI `TestClient` (backend), `Vitest` + React Testing Library (frontend)

---

## 2. System Architecture

### Backend (`backend/`)
Layered architecture following SOLID principles:
1. **Router (`app/routers/questions.py`):** Handles HTTP requests, query params, and status codes (`400`, `404`). Injects `QuestionService` via FastAPI `Depends(get_question_service)`.
2. **Service (`app/services/question_service.py`):** Contains business logic and domain exceptions (`SubjectNotFound`). Depends on the abstract `QuestionRepository`, not SQLite directly.
3. **Repository (`app/repositories/base.py`, `sqlite_repo.py`):** Separates read (`QuestionRepository`) and write/seed (`QuestionWriter`) interfaces. `SqliteQuestionRepository` executes parameterized SQL queries against `app.db`.
4. **Database (`app/database.py`):** `connect()` opens `sqlite3` connections with `sqlite3.Row` row factory and `check_same_thread=False` so FastAPI's threadpool dependency cleanup (`conn.close()`) works safely across worker threads.
5. **Seeding (`seed.py` & `data/*.json`):** Validates JSON files (non-blank questions/answers, unique IDs) and idempotently populates `subjects` and `questions` tables in SQLite.

### Frontend (`frontend/src/`)
1. **Pages (`pages/`):**
   - `Home.jsx`: Lists all Subjects as coloured `Panel`s with question counts and Viewed %.
   - `SubjectPage.jsx`: Loads questions for a Subject and renders `QuestionFeed`.
   - `Profile.jsx`: Links to Bookmarks.
   - `BookmarksPage.jsx`: Loads bookmarked questions by ID (`/api/questions?ids=...`), supports removing individual bookmarks, two-tap "Clear All Bookmarks", and opening any saved question in `QuestionFeed`.
2. **Components (`components/`):**
   - `QuestionFeed.jsx`: Snap-scrolling vertical feed (`scroll-snap-type: y mandatory`), tracks current question index, marks questions Viewed in Subject feeds, and displays `ProgressBar`.
   - `InterviewQuestionView.jsx`: Displays one question, "Show Answer" / "Hide Answer" toggle, `BookmarkButton`, and "Next Question" / "Done" button.
   - `ProgressBar.jsx`: Accessible `role="progressbar"` showing `%` (Subject feeds show `Viewed ÷ total`; Bookmarks feed shows feed position `index + 1 ÷ total`).
3. **State (`state/` & `hooks/`):**
   - `bookmarks.js` / `useBookmarks.js`: Persists bookmarked question IDs in `localStorage` under `"bookmarks"`.
   - `viewed.js` / `useViewed.js`: Persists viewed question IDs per Subject in `localStorage` under `"viewed"`.

---

## 3. Database & API Design

### SQLite Tables
| Table | Columns | Purpose |
|---|---|---|
| `subjects` | `slug` (PK), `name`, `position` | Ordered list of Subjects |
| `questions` | `id` (PK), `subject`, `question`, `answer`, `position` | Ordered Interview Questions per Subject |

### API Endpoints
| Method | Endpoint | Response / Behaviour |
|---|---|---|
| `GET` | `/api/subjects` | Returns list of `Subject` (`slug`, `name`, `count`) |
| `GET` | `/api/questions?subject=<slug>` | Returns ordered `InterviewQuestion` list (`404` if unknown subject) |
| `GET` | `/api/questions?ids=os-01,cn-02` | Returns matching `InterviewQuestion` list (ignores unknown/empty IDs) |
| `GET` | `/api/questions` (no params) | Returns `400` (`Provide either subject or ids`) |

---

## 4. Likely Viva Questions & Model Answers

**Q1: Why did you use plain `sqlite3` instead of an ORM like SQLAlchemy?**
- The schema has only two read-heavy tables (`subjects` and `questions`) with simple queries. Plain `sqlite3` keeps dependencies minimal, avoids ORM overhead, and makes SQL queries explicit and easy to reason about.

**Q2: Why are Bookmarks and Viewed progress stored in `localStorage` instead of SQLite?**
- The app has no user accounts or authentication in v1 so students can start revising immediately without signing up. Storing bookmarks and progress in `localStorage` gives each student their own private state on their device, rather than sharing one global state on the server.

**Q3: Why must question `id`s in `backend/data/*.json` never be reused or renumbered?**
- Bookmarks and Viewed progress in `localStorage` reference questions by their string `id` (e.g., `os-01`). If IDs are renumbered, existing student bookmarks would point to the wrong questions or disappear.

**Q4: How are SOLID principles applied in the backend?**
- **SRP:** Router handles HTTP, Service handles business rules, Repository handles SQL.
- **OCP:** Adding a new Subject only requires adding a JSON file in `backend/data/` and running `seed.py`—no code changes needed.
- **LSP:** Backend tests run against both an in-memory repository and `SqliteQuestionRepository` interchangeably.
- **ISP:** `QuestionRepository` (read) and `QuestionWriter` (seed) are separate interfaces.
- **DIP:** `QuestionService` depends on the `QuestionRepository` abstraction; `SqliteQuestionRepository` is injected via FastAPI `Depends`.

**Q5: What caused the `sqlite3.ProgrammingError` across threads in FastAPI, and how did you fix it?**
- FastAPI runs synchronous `yield` dependencies (`get_question_service`) in AnyIO's worker threadpool. Entering the generator (`connect()`) and exiting it (`conn.close()`) can run on different worker threads. Setting `check_same_thread=False` in `app/database.py` allows the per-request connection to be closed cleanly by AnyIO's threadpool.

**Q6: Why does the Bookmarks feed progress bar track position (`index + 1`) instead of `Viewed` count?**
- Students usually bookmark questions while viewing them in a Subject feed, so all bookmarked questions are already marked `Viewed`. Tracking `Viewed` count in the Bookmarks feed would show 100% immediately and never move; tracking `index + 1` of `total` reflects progress through the saved list.

**Q7: How does `seed.py` ensure re-running it is safe?**
- It validates all JSON files first (no blank text, no duplicate IDs) and upserts/replaces subject and question data deterministically so running `seed.py` multiple times produces the exact same counts without duplicates.

**Q8: How do you test the application?**
- **Backend (`pytest`):** Data integrity tests (`test_data.py`) verify JSON counts, non-blank fields, and idempotent seeding; API tests (`test_api.py`) verify endpoints and error codes (`400`, `404`) against both in-memory and SQLite repositories.
- **Frontend (`vitest` + React Testing Library):** Component, page, and `localStorage` state tests verify answer toggling, bookmark persistence, progress bar calculations, error/empty states, and two-tap clear confirmation.
