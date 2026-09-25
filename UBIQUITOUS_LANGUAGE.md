# UBIQUITOUS_LANGUAGE.md

**Product:** a simple web app of concise, topic-wise revision material for students preparing for placements. Built for the last few hours before an interview or Online Assessment (OA).

**Rule:** if a word is in this file, it is used exactly this way in the UI copy, the docs, the issue tracker, and the code. If a word is in an "Aliases to avoid" cell, it does not appear in any of those places.

> Code locations below show the current v1 layout (`backend/app/`, `backend/data/`, `frontend/src/` in Python + JavaScript) for implemented terms, and target TypeScript paths (`src/types/`, `src/content/`, `src/lib/`) for planned features not yet built. Keep the names consistent across both.

---

## 1. Terms

### Content (what the Student reads)

| Term | Definition | Aliases to avoid | Named in code at |
|---|---|---|---|
| **Subject** | A top-level placement discipline: DBMS, OS, CN, OOP, DSA, SQL, System Design, Aptitude, HR. Contains Topics. | Course, Category, Module, Domain, Section | `backend/app/schemas.py` → `Subject`; `backend/data/<subject-slug>.json` |
| **Topic** | One named concept inside a Subject that can be revised in one sitting (e.g. Deadlock, Normalization, Binary Search). The unit the Student marks as Revised. | Chapter, Lesson, Unit, Concept, Pattern | `src/types/content.ts` → `Topic`; `src/content/<subject-slug>/<topic-slug>.md` |
| **Topic Sheet** | The single crisp page for one Topic: an ordered list of Revision Cards followed by Interview Questions. Readable within its Read Time. | Notes, Cheat Sheet, Article, Page, Tutorial | `src/types/content.ts` → `TopicSheet`; `src/components/TopicSheet.tsx` |
| **Revision Card** | The smallest unit of content: one fact, definition, formula, or pitfall in roughly 60 words or fewer. A Topic Sheet is made of these. | Note, Snippet, Point, Flashcard, Bullet | `src/types/content.ts` → `RevisionCard`; `src/components/RevisionCardView.tsx` |
| **Interview Question** | A question an interviewer asks aloud, paired with a short model answer. Belongs to one Topic. | FAQ, Q&A, Flashcard, Quiz item, Problem | `backend/app/schemas.py` → `InterviewQuestion`; `frontend/src/components/InterviewQuestionView.jsx` |
| **Read Time** | Estimated minutes to read a Topic Sheet once. Computed from word count, never hand-entered. | Duration, Length, Study Time, Estimate | `src/lib/readTime.ts` → `readTimeMinutes()` |
| **Priority** | How much a Topic matters for placements: `must-know` or `good-to-know`. Set per Topic by the content authors. | Importance, Weightage, Difficulty, Level, Frequency | `src/types/content.ts` → `Priority` |
| **Company Tag** | A label linking a Topic or Interview Question to a company known to ask it (e.g. TCS, Infosys, Amazon). | Label, Employer, Brand | `src/types/content.ts` → `CompanyTag` |
| **Round** | A stage of a company's hiring process. One of `oa`, `technical`, `hr`. A Topic or Interview Question can be tagged with the Rounds where it is relevant. | Stage, Phase, Test, Level | `src/types/content.ts` → `Round` |
| **OA** | Online Assessment: the timed, remote first Round (aptitude, MCQs, coding). Always written "OA" in the UI. | Test, Online Test, Coding Round, Screening | `src/types/content.ts` → `Round` (`"oa"`) |
| **Source** | The reference a Revision Card's claim is checked against (a textbook, official docs, a standard). | Reference, Citation, Link, Origin | `src/types/content.ts` → `Source` |
| **Verified** | A Revision Card whose content a reviewer has checked against its Source. Shown with a badge. This is the trust signal. | Reviewed, Approved, Checked, Official | `src/types/content.ts` → `RevisionCard.verified` |

### Student activity (what the Student does)

| Term | Definition | Aliases to avoid | Named in code at |
|---|---|---|---|
| **Student** | The person using the app to prepare for placements. | User, Candidate, Learner, Aspirant, Account | `src/types/student.ts` → `Student` |
| **Time Budget** | The number of minutes the Student says they have right now (e.g. 120). Input to the Crash Plan. | Time Limit, Available Time, Duration, Window | `src/lib/crashPlan.ts` → `TimeBudget` |
| **Crash Plan** | An ordered list of Topics generated from a Time Budget and a Priority/Round filter. Total Read Time never exceeds the Time Budget. This is the "few hours before the interview" feature. | Roadmap, Schedule, Playlist, Study Plan, Itinerary | `src/lib/crashPlan.ts` → `CrashPlan`, `buildCrashPlan()` |
| **Daily Set** | The small group of Topics the app picks automatically for today's revision without the Student asking. Differs from a Crash Plan, which the Student requests with a Time Budget. | Daily Plan, Task of the Day, Daily Challenge, Recommendation | `src/lib/dailySet.ts` → `DailySet`, `buildDailySet()` |
| **Revision Session** | One continuous sitting in which the Student works through a Crash Plan or Daily Set, from start to end. Recorded with a start time, end time, and the Topics touched. | Study Session, Sitting, Attempt, Run | `src/types/student.ts` → `RevisionSession`; `src/state/revisionSessions.ts` |
| **Viewed** | The Student opened a Topic Sheet (or reached an Interview Question in v1). Automatic and weak: it does not change Topic Status. | Read, Seen, Visited, Opened | `frontend/src/state/viewed.js` → `getViewedMap()`, `markViewed()` |
| **Topic Status** | The Student's own mark on a Topic: `not-revised`, `revised`, or `shaky`. Set only by an explicit Student action. | Progress, Mastery, Completion, Done, Learned | `src/types/student.ts` → `TopicStatus`; `src/state/progress.ts` |
| **Revised** | Topic Status meaning "I went through this and feel fine". | Completed, Done, Mastered, Finished | `src/types/student.ts` → `TopicStatus` (`"revised"`) |
| **Shaky** | Topic Status meaning "I went through this and still don't trust my recall". Shaky Topics are favored by the next Crash Plan and Daily Set. | Weak, Hard, Difficult, Needs Work, Red | `src/types/student.ts` → `TopicStatus` (`"shaky"`) |
| **Streak** | The count of consecutive calendar days on which the Student finished at least one Revision Session. | Chain, Run, Habit Count, Days Active | `src/state/streak.ts` → `Streak`, `currentStreak()` |
| **Bookmark** | A Topic, Revision Card, or Interview Question the Student saved to return to. Independent of Topic Status. | Favorite, Star, Save, Pin, Watchlist | `frontend/src/state/bookmarks.js` → `getBookmarkIds()`, `setBookmarked()` |

---

## 2. Flagged ambiguities

Each entry: the clash, the winner, and what to do with the loser.

### 2.1 "Topic" vs "Subject" vs "Module" vs "Concept" (one word, many levels)
Material gets called "DBMS", "Normalization", and "Normal Forms" interchangeably.
**Winner:**
- **Subject** is the container (DBMS).
- **Topic** is the revisable unit (Normalization).
- Anything smaller is a **Revision Card**.
- "Module", "Chapter", and "Concept" are retired.

For DSA, a technique such as "Sliding Window" is a **Topic**, not a "Pattern". There is no separate Pattern type.

### 2.2 "Card" (the domain object) vs "card" (the UI box)
Designers say "card" for any bordered box (a Company Tag box, a Crash Plan summary).
**Winner:** **Revision Card** is the only thing called a card. UI containers are `Panel` in code and "box" in conversation. Never name a component `Card` or `*Card` unless it renders a Revision Card.

### 2.3 "Revised" vs "Viewed" vs "Completed"
Opening a sheet is not the same as revising it, and "completed" implies there is an end to revision.
**Winner:**
- **Viewed** is automatic and carries no meaning for planning.
- **Revised** is an explicit Student mark.
- "Completed", "Done", and "Finished" are not statuses.

Progress bars count **Revised** Topics only (in v1, before Topics/Revised exist, Subject bars temporarily count **Viewed** Interview Questions and the Bookmarks feed bar tracks feed position).

### 2.4 "Revised" vs "Reviewed" vs "Verified"
One letter apart in speech, and they describe different people. A Student **revises**. A content reviewer **verifies**.
**Winner:**
- **Revised** is the Student's mark on a Topic.
- **Verified** is the content team's mark on a Revision Card.
- "Reviewed" is banned entirely because it collides with both.

### 2.5 "Plan" (Crash Plan vs Daily Set vs "Study Plan")
Both features produce an ordered list of Topics, so people say "plan" for both.
**Winner:**
- **Crash Plan** is Student-initiated and driven by a **Time Budget**.
- **Daily Set** is system-initiated and driven by the calendar day.
- "Plan" alone is not used. "Study Plan" and "Roadmap" are retired because the product is not a multi-week course.

They share one internal builder, but the names stay separate in the UI and in code.

### 2.6 "Session" (Revision Session vs login session)
In web code, `session` usually means authentication.
**Winner:** **Revision Session** keeps the full phrase everywhere. Bare `session` in code refers only to auth and must never hold study data. If the app has no accounts in v1, there is no bare `session` at all.

### 2.7 "Question" vs "Problem" vs "Quiz"
Interviewers ask questions. OAs give coding problems and MCQs. This app teaches neither by simulation.
**Winner:**
- **Interview Question** is the only question type, a spoken question with a model answer.
- "Problem" is reserved for hosted coding problems, which are out of scope for v1.
- "Quiz" and "Flashcard" are not used. The app is revision, not testing.

### 2.8 "Priority" vs "Difficulty" vs "Frequency"
These get conflated into one star rating.
**Winner:**
- **Priority** (must-know or good-to-know) is the only ranking on a Topic.
- **Difficulty** is not modeled.
- How often a company asks it is expressed through **Company Tag**, not a number.

### 2.9 "Round" vs "OA" vs "Test"
"OA round", "online test", and "coding round" all point at the same first stage.
**Winner:** **OA** is the name for that stage and **Round** is the umbrella type (`oa`, `technical`, `hr`). "Test" and "coding round" are retired. Repeat revision of the same Topic is never called a "round". It is simply another Revision Session.

### 2.10 "User" vs "Student"
Engineers default to `user`.
**Winner:** **Student** in the UI, docs, and domain code. `user` is allowed only in generic infrastructure with no domain meaning (e.g. a third-party analytics SDK field). Do not use "candidate"; it describes the Student from the employer's side, not ours.

### 2.11 "Read Time" vs "Time Budget"
Both are minutes, and mixing them up breaks the Crash Plan math.
**Winner:**
- **Read Time** belongs to content (how long a Topic Sheet takes).
- **Time Budget** belongs to the Student (how long they have).

A Crash Plan is valid only when the sum of Read Times is at most the Time Budget. Variables must carry the full name (`readTimeMinutes`, `timeBudgetMinutes`); never a bare `duration` or `minutes`.

---

## 3. Change policy

- A new domain word needs a row in Section 1 before it appears in code or UI.
- A rename is a find-and-replace across code, content, and copy in a single change.
- If two people use different words for the same thing in review, the one in this file wins. If neither is here, add the entry first.
