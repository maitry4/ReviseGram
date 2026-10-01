from app.repositories.base import QuestionRepository, QuestionWriter
from app.schemas import InterviewQuestion, Subject

SCHEMA = """
CREATE TABLE IF NOT EXISTS subjects(slug TEXT PRIMARY KEY, name TEXT NOT NULL, position INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS questions(
  id TEXT PRIMARY KEY,
  subject TEXT NOT NULL REFERENCES subjects(slug),
  question TEXT NOT NULL, answer TEXT NOT NULL, position INTEGER NOT NULL,
  UNIQUE(subject, question));
"""
SELECT = ("SELECT q.id, q.subject, q.question, q.answer, q.position "
          "FROM questions q JOIN subjects s ON s.slug = q.subject ")

class SqliteQuestionRepository(QuestionRepository, QuestionWriter):
    def __init__(self, conn):
        self.conn = conn
        self.conn.executescript(SCHEMA)

    def list_subjects(self):
        rows = self.conn.execute(
            "SELECT s.slug, s.name, COUNT(q.id) AS count FROM subjects s "
            "LEFT JOIN questions q ON q.subject = s.slug GROUP BY s.slug ORDER BY s.position")
        return [Subject(**dict(r)) for r in rows]

    def list_by_subject(self, slug):
        rows = self.conn.execute(SELECT + "WHERE q.subject = ? ORDER BY q.position", (slug,))
        return [InterviewQuestion(**dict(r)) for r in rows]

    def list_by_ids(self, ids):
        if not ids:
            return []
        marks = ",".join("?" * len(ids))
        rows = self.conn.execute(SELECT + f"WHERE q.id IN ({marks}) ORDER BY s.position, q.position", ids)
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
                    "INSERT INTO questions VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET "
                    "question=excluded.question, answer=excluded.answer, position=excluded.position",
                    (q.id, slug, q.question, q.answer, q.position))
