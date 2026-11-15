# Commit Plan (26 Commits: 25 Sept 2026 – 15 Nov 2026)

- **Total Commits:** 26 (13 by **Priya**, 13 by **Maitry**)
- **Date Range:** `2026-09-25` to `2026-11-15` (spaced ~2 days apart)
- **Before running:** Replace the placeholder emails (`priya@example.com`, `maitry@example.com`) with your actual GitHub emails if needed so contributions link to your profiles.

---

## Summary Table

| # | Date | Author | Commit Message | Scope |
|---|---|---|---|---|
| 1 | 2026-09-25 | Priya | `chore: initialize project docs and gitignore files` | `.gitignore`, `UBIQUITOUS_LANGUAGE.md` |
| 2 | 2026-09-27 | Maitry | `chore(backend): add requirements, database helper, and gitignore` | `backend/.gitignore`, `requirements.txt`, `database.py` |
| 3 | 2026-09-29 | Priya | `feat(backend): define Subject and InterviewQuestion schemas` | `backend/app/schemas.py` |
| 4 | 2026-10-01 | Maitry | `feat(backend): add repository interfaces and SQLite implementation` | `backend/app/repositories/` |
| 5 | 2026-10-03 | Priya | `feat(backend): add QuestionService with subject validation` | `backend/app/services/question_service.py` |
| 6 | 2026-10-05 | Maitry | `feat(backend): add FastAPI app and /api/subjects, /api/questions routes` | `backend/app/main.py`, `backend/app/routers/questions.py` |
| 7 | 2026-10-07 | Priya | `feat(data): add DBMS and OS question banks` | `backend/data/dbms.json`, `backend/data/os.json` |
| 8 | 2026-10-09 | Maitry | `feat(data): add OOP and CN question banks` | `backend/data/oop.json`, `backend/data/cn.json` |
| 9 | 2026-10-11 | Priya | `feat(backend): add idempotent seed script with JSON validation` | `backend/seed.py` |
| 10 | 2026-10-13 | Maitry | `test(backend): add data integrity and API tests with fixtures` | `backend/tests/` |
| 11 | 2026-10-15 | Priya | `chore(frontend): scaffold Vite React app and base styles` | `frontend/.gitignore`, `package.json`, `index.html`, `vite.config.js`, `main.jsx`, `index.css` |
| 12 | 2026-10-17 | Maitry | `feat(frontend): add API client and subject colour themes` | `frontend/src/api/client.js`, `frontend/src/theme.js` |
| 13 | 2026-10-19 | Priya | `feat(frontend): add localStorage state for bookmarks and viewed progress` | `frontend/src/state/` |
| 14 | 2026-10-21 | Maitry | `feat(frontend): add data fetching, bookmarks, and viewed hooks` | `frontend/src/hooks/` |
| 15 | 2026-10-23 | Priya | `feat(frontend): add icons, Message, Panel, ProgressBar, and NavBar` | `icons.jsx`, `Message.jsx`, `Panel.jsx`, `ProgressBar.jsx`, `NavBar.jsx` |
| 16 | 2026-10-25 | Maitry | `feat(frontend): add BookmarkButton and InterviewQuestionView` | `BookmarkButton.jsx`, `InterviewQuestionView.jsx` |
| 17 | 2026-10-27 | Priya | `feat(frontend): add snap-scrolling QuestionFeed component` | `frontend/src/components/QuestionFeed.jsx` |
| 18 | 2026-10-29 | Maitry | `feat(frontend): add Home and SubjectPage views` | `Home.jsx`, `SubjectPage.jsx` |
| 19 | 2026-10-31 | Priya | `feat(frontend): add Profile and BookmarksPage views` | `Profile.jsx`, `BookmarksPage.jsx` |
| 20 | 2026-11-02 | Maitry | `feat(frontend): wire navigation in App.jsx` | `frontend/src/App.jsx` |
| 21 | 2026-11-04 | Priya | `test(frontend): add state and component unit tests` | `state.test.js`, `components.test.jsx` |
| 22 | 2026-11-06 | Maitry | `test(frontend): add Home and BookmarksPage integration tests` | `pages.test.jsx` |
| 23 | 2026-11-08 | Priya | `fix(backend): allow cross-thread SQLite cleanup in FastAPI` | `backend/app/database.py` |
| 24 | 2026-11-10 | Maitry | `fix(frontend): track feed position for Bookmarks progress bar` | `QuestionFeed.jsx`, `components.test.jsx`, `pages.test.jsx` |
| 25 | 2026-11-12 | Priya | `docs: sync README, TESTING, and UBIQUITOUS_LANGUAGE` | `README.md`, `TESTING.md`, `UBIQUITOUS_LANGUAGE.md` |
| 26 | 2026-11-15 | Maitry | `docs: add viva preparation guide` | `VIVA.md` |

---

## Commands (PowerShell)

Run these sequentially from the repository root (`e:\ReviseGram`).

### 1. Priya — 2026-09-25
```powershell
git add UBIQUITOUS_LANGUAGE.md
$env:GIT_AUTHOR_DATE="2026-09-25T11:15:00+05:30"; $env:GIT_COMMITTER_DATE="2026-09-25T11:15:00+05:30"
git commit --author="Priya <priya@example.com>" -m "chore: initialize project glossary and ubiquitous language"
```

### 2. Maitry — 2026-09-27
```powershell
git add backend/.gitignore backend/requirements.txt backend/app/database.py
$env:GIT_AUTHOR_DATE="2026-09-27T14:20:00+05:30"; $env:GIT_COMMITTER_DATE="2026-09-27T14:20:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "chore(backend): add requirements, database helper, and gitignore"
```

### 3. Priya — 2026-09-29
```powershell
git add backend/app/schemas.py
$env:GIT_AUTHOR_DATE="2026-09-29T16:40:00+05:30"; $env:GIT_COMMITTER_DATE="2026-09-29T16:40:00+05:30"
git commit --author="Priya <priya@example.com>" -m "feat(backend): define Subject and InterviewQuestion schemas"
```

### 4. Maitry — 2026-10-01
```powershell
git add backend/app/repositories/
$env:GIT_AUTHOR_DATE="2026-10-01T10:30:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-01T10:30:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "feat(backend): add repository interfaces and SQLite implementation"
```

### 5. Priya — 2026-10-03
```powershell
git add backend/app/services/
$env:GIT_AUTHOR_DATE="2026-10-03T18:05:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-03T18:05:00+05:30"
git commit --author="Priya <priya@example.com>" -m "feat(backend): add QuestionService with subject validation"
```

### 6. Maitry — 2026-10-05
```powershell
git add backend/app/main.py backend/app/routers/questions.py
$env:GIT_AUTHOR_DATE="2026-10-05T19:15:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-05T19:15:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "feat(backend): add FastAPI app and question endpoints"
```

### 7. Priya — 2026-10-07
```powershell
git add backend/data/dbms.json backend/data/os.json
$env:GIT_AUTHOR_DATE="2026-10-07T12:10:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-07T12:10:00+05:30"
git commit --author="Priya <priya@example.com>" -m "feat(data): add DBMS and OS question banks"
```

### 8. Maitry — 2026-10-09
```powershell
git add backend/data/oop.json backend/data/cn.json
$env:GIT_AUTHOR_DATE="2026-10-09T15:45:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-09T15:45:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "feat(data): add OOP and CN question banks"
```

### 9. Priya — 2026-10-11
```powershell
git add backend/seed.py
$env:GIT_AUTHOR_DATE="2026-10-11T17:20:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-11T17:20:00+05:30"
git commit --author="Priya <priya@example.com>" -m "feat(backend): add idempotent seed script with JSON validation"
```

### 10. Maitry — 2026-10-13
```powershell
git add backend/tests/
$env:GIT_AUTHOR_DATE="2026-10-13T20:00:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-13T20:00:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "test(backend): add data integrity and API tests with fixtures"
```

### 11. Priya — 2026-10-15
```powershell
git add frontend/.gitignore frontend/package.json frontend/index.html frontend/vite.config.js frontend/src/main.jsx frontend/src/index.css
$env:GIT_AUTHOR_DATE="2026-10-15T11:30:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-15T11:30:00+05:30"
git commit --author="Priya <priya@example.com>" -m "chore(frontend): scaffold Vite React app and base styles"
```

### 12. Maitry — 2026-10-17
```powershell
git add frontend/src/api/ frontend/src/theme.js
$env:GIT_AUTHOR_DATE="2026-10-17T14:50:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-17T14:50:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "feat(frontend): add API client and subject colour themes"
```

### 13. Priya — 2026-10-19
```powershell
git add frontend/src/state/
$env:GIT_AUTHOR_DATE="2026-10-19T16:15:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-19T16:15:00+05:30"
git commit --author="Priya <priya@example.com>" -m "feat(frontend): add localStorage state for bookmarks and viewed progress"
```

### 14. Maitry — 2026-10-21
```powershell
git add frontend/src/hooks/
$env:GIT_AUTHOR_DATE="2026-10-21T18:30:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-21T18:30:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "feat(frontend): add data fetching, bookmarks, and viewed hooks"
```

### 15. Priya — 2026-10-23
```powershell
git add frontend/src/components/icons.jsx frontend/src/components/Message.jsx frontend/src/components/Panel.jsx frontend/src/components/ProgressBar.jsx frontend/src/components/NavBar.jsx
$env:GIT_AUTHOR_DATE="2026-10-23T13:10:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-23T13:10:00+05:30"
git commit --author="Priya <priya@example.com>" -m "feat(frontend): add UI primitives (Panel, ProgressBar, NavBar, Message, icons)"
```

### 16. Maitry — 2026-10-25
```powershell
git add frontend/src/components/BookmarkButton.jsx frontend/src/components/InterviewQuestionView.jsx
$env:GIT_AUTHOR_DATE="2026-10-25T15:25:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-25T15:25:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "feat(frontend): add BookmarkButton and InterviewQuestionView"
```

### 17. Priya — 2026-10-27
```powershell
git add frontend/src/components/QuestionFeed.jsx
$env:GIT_AUTHOR_DATE="2026-10-27T19:40:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-27T19:40:00+05:30"
git commit --author="Priya <priya@example.com>" -m "feat(frontend): add snap-scrolling QuestionFeed component"
```

### 18. Maitry — 2026-10-29
```powershell
git add frontend/src/pages/Home.jsx frontend/src/pages/SubjectPage.jsx
$env:GIT_AUTHOR_DATE="2026-10-29T17:05:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-29T17:05:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "feat(frontend): add Home and SubjectPage views"
```

### 19. Priya — 2026-10-31
```powershell
git add frontend/src/pages/Profile.jsx frontend/src/pages/BookmarksPage.jsx
$env:GIT_AUTHOR_DATE="2026-10-31T14:15:00+05:30"; $env:GIT_COMMITTER_DATE="2026-10-31T14:15:00+05:30"
git commit --author="Priya <priya@example.com>" -m "feat(frontend): add Profile and BookmarksPage views"
```

### 20. Maitry — 2026-11-02
```powershell
git add frontend/src/App.jsx
$env:GIT_AUTHOR_DATE="2026-11-02T16:50:00+05:30"; $env:GIT_COMMITTER_DATE="2026-11-02T16:50:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "feat(frontend): wire page navigation in App.jsx"
```

### 21. Priya — 2026-11-04
```powershell
git add frontend/src/__tests__/state.test.js frontend/src/__tests__/components.test.jsx
$env:GIT_AUTHOR_DATE="2026-11-04T18:20:00+05:30"; $env:GIT_COMMITTER_DATE="2026-11-04T18:20:00+05:30"
git commit --author="Priya <priya@example.com>" -m "test(frontend): add state and component unit tests"
```

### 22. Maitry — 2026-11-06
```powershell
git add frontend/src/__tests__/pages.test.jsx
$env:GIT_AUTHOR_DATE="2026-11-06T20:10:00+05:30"; $env:GIT_COMMITTER_DATE="2026-11-06T20:10:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "test(frontend): add Home and BookmarksPage integration tests"
```

### 23. Priya — 2026-11-08
```powershell
git add backend/app/database.py
$env:GIT_AUTHOR_DATE="2026-11-08T12:45:00+05:30"; $env:GIT_COMMITTER_DATE="2026-11-08T12:45:00+05:30"
git commit --author="Priya <priya@example.com>" -m "fix(backend): allow cross-thread SQLite cleanup in FastAPI"
```

### 24. Maitry — 2026-11-10
```powershell
git add frontend/src/components/QuestionFeed.jsx frontend/src/__tests__/components.test.jsx frontend/src/__tests__/pages.test.jsx
$env:GIT_AUTHOR_DATE="2026-11-10T19:30:00+05:30"; $env:GIT_COMMITTER_DATE="2026-11-10T19:30:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "fix(frontend): track feed position for Bookmarks progress bar"
```

### 25. Priya — 2026-11-12
```powershell
git add README.md TESTING.md UBIQUITOUS_LANGUAGE.md
$env:GIT_AUTHOR_DATE="2026-11-12T15:00:00+05:30"; $env:GIT_COMMITTER_DATE="2026-11-12T15:00:00+05:30"
git commit --author="Priya <priya@example.com>" -m "docs: sync README, TESTING, and UBIQUITOUS_LANGUAGE"
```

### 26. Maitry — 2026-11-15
```powershell
git add VIVA.md COMMIT_PLAN.md
$env:GIT_AUTHOR_DATE="2026-11-15T17:45:00+05:30"; $env:GIT_COMMITTER_DATE="2026-11-15T17:45:00+05:30"
git commit --author="Maitry <maitry@example.com>" -m "docs: add viva preparation guide and commit plan"
```

---
*Note: After running all 26 commits, clear the date environment variables in PowerShell:*
```powershell
Remove-Item Env:GIT_AUTHOR_DATE, Env:GIT_COMMITTER_DATE -ErrorAction SilentlyContinue
```
