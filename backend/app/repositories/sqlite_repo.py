from app.repositories.base import QuestionRepository, QuestionWriter
from app.schemas import InterviewQuestion, Subject

SCHEMA = """
CREATE TABLE IF NOT EXISTS subjects(slug TEXT PRIMARY KEY, name TEXT NOT NULL, position INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS questions(
  id TEXT PRIMARY KEY,
  subject TEXT NOT NULL REFERENCES subjects(slug),
  question TEXT NOT NULL, answer TEXT NOT NULL, position INTEGER NOT NULL,
  priority TEXT NOT NULL DEFAULT 'good-to-know' CHECK (priority IN ('must-know', 'good-to-know')),
  UNIQUE(subject, question));
"""
SELECT = ("SELECT q.id, q.subject, q.question, q.answer, q.position, q.priority "
          "FROM questions q JOIN subjects s ON s.slug = q.subject ")

def _escape_like(value: str) -> str:
    return value.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")

class SqliteQuestionRepository(QuestionRepository, QuestionWriter):
    def __init__(self, conn):
        self.conn = conn
        self.conn.executescript(SCHEMA)
        cols = {row["name"] for row in self.conn.execute("PRAGMA table_info(questions)")}
        if "priority" not in cols:
            with self.conn:
                self.conn.execute(
                    "ALTER TABLE questions ADD COLUMN priority TEXT NOT NULL "
                    "DEFAULT 'good-to-know' CHECK (priority IN ('must-know', 'good-to-know'))"
                )

    def list_subjects(self):
        rows = self.conn.execute(
            "SELECT s.slug, s.name, COUNT(q.id) AS count FROM subjects s "
            "LEFT JOIN questions q ON q.subject = s.slug GROUP BY s.slug ORDER BY s.position")
        return [Subject(**dict(r)) for r in rows]

    def list_by_subject(self, slug, priority=None):
        if priority is not None:
            rows = self.conn.execute(
                SELECT + "WHERE q.subject = ? AND q.priority = ? ORDER BY q.position",
                (slug, priority),
            )
        else:
            rows = self.conn.execute(SELECT + "WHERE q.subject = ? ORDER BY q.position", (slug,))
        return [InterviewQuestion(**dict(r)) for r in rows]

    def list_by_ids(self, ids):
        if not ids:
            return []
        marks = ",".join("?" * len(ids))
        rows = self.conn.execute(SELECT + f"WHERE q.id IN ({marks}) ORDER BY s.position, q.position", ids)
        return [InterviewQuestion(**dict(r)) for r in rows]

    def search(self, q=None, subject=None, priority=None, limit=50):
        conditions = []
        params = []
        if q is not None:
            pattern = f"%{_escape_like(q)}%"
            conditions.append("(LOWER(q.question) LIKE LOWER(?) ESCAPE '\\' OR LOWER(q.answer) LIKE LOWER(?) ESCAPE '\\')")
            params.extend([pattern, pattern])
        if subject is not None:
            conditions.append("q.subject = ?")
            params.append(subject)
        if priority is not None:
            conditions.append("q.priority = ?")
            params.append(priority)
        where = f"WHERE {' AND '.join(conditions)} " if conditions else ""
        params.append(limit)
        rows = self.conn.execute(SELECT + where + "ORDER BY s.position, q.position LIMIT ?", params)
        return [InterviewQuestion(**dict(r)) for r in rows]

    def replace_subject(self, slug, name, order, questions):
        with self.conn:
            self.conn.execute(
                "INSERT INTO subjects VALUES(?,?,?) ON CONFLICT(slug) DO UPDATE SET name=excluded.name, position=excluded.position",
                (slug, name, order))
            marks = ",".join("?" * len(questions))
            self.conn.execute(f"DELETE FROM questions WHERE subject=? AND id NOT IN ({marks})",
                              [slug, *[q.id for q in questions]])
            for q in questions:
                self.conn.execute(
                    "INSERT INTO questions VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET "
                    "question=excluded.question, answer=excluded.answer, position=excluded.position, "
                    "priority=excluded.priority",
                    (q.id, slug, q.question, q.answer, q.position, q.priority))
