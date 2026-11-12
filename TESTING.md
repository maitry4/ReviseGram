# Testing Guide

Goal: a Student can scroll, bookmark and see their position without surprises. Tests stay small and fast.

## Tools

| Area | Tool |
|---|---|
| Backend | `pytest` + FastAPI `TestClient` |
| Frontend | `Vitest` + React Testing Library |

```bash
cd backend && pytest
cd frontend && npm test
```

## 1. Data Checks (`backend/tests/test_data.py`)

| ID | Check | Expected |
|---|---|---|
| D1 | Questions per Subject in the DB | Equals the count in its JSON file, and is above 0 |
| D2 | Total | Equals the sum over all files |
| D3 | Question and answer text | Never blank |
| D4 | Duplicates | None within a Subject, and ids are unique |
| D5 | Run `seed.py` twice | Same counts, no duplicates |

## 2. Backend Tests (`backend/tests/test_api.py`)

Every test runs against both an in-memory repository and SQLite (`:memory:`), which proves the repositories are interchangeable.

| ID | Test | Expected |
|---|---|---|
| B1 | `GET /api/subjects` | All Subjects with counts, in order |
| B2 | `GET /api/questions?subject=os` | Only OS, ordered by `position` |
| B3 | `GET /api/questions?subject=xyz` | 404 with a clear message |
| B8 | `GET /api/questions?ids=os-01,cn-02` | Exactly those two |
| B9 | Unknown or empty `ids` | Empty list, no error |
| B10 | No `subject` and no `ids` | 400 |

Bookmark and progress API tests (old B4 to B7, B9 to B12) no longer apply: those live in the browser.

## 3. Frontend Tests (`frontend/src/__tests__/`)

| ID | Test | Expected |
|---|---|---|
| F1 | Render `InterviewQuestionView` | Shows the question, hides the answer |
| F2 | Tap Show Answer / Hide Answer | Answer appears and disappears |
| F3 | Tap Bookmark | Handler called, button is pressed |
| F4 | Tap a pressed Bookmark | Handler called, button is not pressed |
| F5 | `ProgressBar` 25 of 50 | 50% |
| F6 | `ProgressBar` with 0 | 0%, no crash |
| F7 | Home | One Panel per Subject with count and Viewed %, tapping opens it |
| F8 | API fails | Friendly message, no crash |
| F9 | Bookmarks page with none saved | Friendly empty state |
| F10 | Bookmark, then remount | Bookmark is still there |
| F11 | `state/` (bookmarks, viewed) | Add, de-duplicate, remove, clear, survive corrupted storage |
| F12 | Reach a question | It is marked Viewed and progress fills (Bookmarks feed tracks position) |
| F13 | Remove one row on the Bookmarks page | Row disappears, storage updated |
| F14 | Clear All Bookmarks | Needs a second tap, then empties the list |
| F15 | Next Question | Calls the handler; the last question says Done |
| F16 | Open a row on Bookmarks | Opens `QuestionFeed` at that question with position progress |

## 4. Manual Checklist (before every release, phone-sized and desktop)

- [ ] Home shows a coloured Panel per Subject with the right count and a Viewed %
- [ ] Opening a Subject shows its header, a progress bar and Q1
- [ ] Scrolling snaps one question at a time, and Next Question moves to the next
- [ ] Show Answer works on every question; the last question says Done
- [ ] The progress % rises as you go, and is still there on Home after a refresh
- [ ] Bookmark a question, refresh, and it is still Bookmarked
- [ ] Profile → Bookmarks lists only saved questions, tapping a row opens it at that question
- [ ] Removing a row and Clear All Bookmarks work, and the empty state shows when none are left
- [ ] Backend stopped: Home shows a clear message, not a blank screen
- [ ] Re-running `seed.py` does not change or lose any Bookmark or progress
- [ ] Text is readable on every Subject colour (yellow, purple, dark, green)

## 5. Acceptance Criteria

1. Every Subject file loads with all its questions
2. Bookmarks and progress persist across refreshes and restarts, and keep pointing at the right question after a re-seed
3. A new Student can start revising within 5 seconds, with no sign-up
4. All automated tests pass
5. The manual checklist is fully ticked
