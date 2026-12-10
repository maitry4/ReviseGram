"""Loads data/*.json into SQLite. Safe to run any number of times."""
import json
from pathlib import Path
from app.database import connect
from app.repositories.base import QuestionWriter
from app.repositories.sqlite_repo import SqliteQuestionRepository
from app.schemas import InterviewQuestion

DATA_DIR = Path(__file__).resolve().parent / "data"
VALID_PRIORITIES = {"must-know", "good-to-know"}

def load_subjects(data_dir=DATA_DIR):
    return [json.loads(f.read_text("utf-8")) for f in sorted(Path(data_dir).glob("*.json"))]

def validate(subjects):
    ids = set()
    for s in subjects:
        texts = set()
        if not s["questions"]:
            raise ValueError(f"{s['slug']}: no questions")
        for q in s["questions"]:
            if not q["question"].strip() or not q["answer"].strip():
                raise ValueError(f"{q['id']}: blank question or answer")
            if q.get("priority") not in VALID_PRIORITIES:
                raise ValueError(f"{q['id']}: invalid priority")
            if q["question"] in texts or q["id"] in ids:
                raise ValueError(f"{q['id']}: duplicate")
            texts.add(q["question"]); ids.add(q["id"])

def seed(writer: QuestionWriter, data_dir=DATA_DIR) -> dict:
    subjects = load_subjects(data_dir)
    validate(subjects)
    for s in subjects:
        qs = [InterviewQuestion(id=q["id"], subject=s["slug"], question=q["question"],
                                answer=q["answer"], position=i, priority=q["priority"])
              for i, q in enumerate(s["questions"])]
        writer.replace_subject(s["slug"], s["name"], s["order"], qs)
    return {s["slug"]: len(s["questions"]) for s in subjects}

if __name__ == "__main__":
    print(seed(SqliteQuestionRepository(connect())))
