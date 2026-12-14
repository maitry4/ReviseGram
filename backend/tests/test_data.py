import pytest
from app.database import connect
from app.repositories.sqlite_repo import SqliteQuestionRepository
from seed import seed, validate

def test_every_subject_has_questions(json_subjects):  # D1
    assert json_subjects and all(s["questions"] for s in json_subjects)

def test_db_counts_match_files(repo, json_subjects):  # D1, D2
    counts = {s.slug: s.count for s in repo.list_subjects()}
    assert counts == {s["slug"]: len(s["questions"]) for s in json_subjects}

def test_no_blank_text_or_duplicates(json_subjects):  # D3, D4
    validate(json_subjects)  # raises on any blank or duplicate

def test_validate_rejects_bad_data():
    bad = [{"slug": "x", "questions": [{"id": "x-1", "question": "Q", "answer": " ", "priority": "must-know"}]}]
    with pytest.raises(ValueError):
        validate(bad)

def test_seed_twice_is_stable(sqlite_repo):  # D5
    first = seed(sqlite_repo)
    seed(sqlite_repo)
    assert {s.slug: s.count for s in sqlite_repo.list_subjects()} == first

def test_all_questions_have_valid_priority(json_subjects):  # D6
    assert all(
        q.get("priority") in {"must-know", "good-to-know"}
        for s in json_subjects
        for q in s["questions"]
    )

def test_every_subject_has_both_priorities(json_subjects):  # D7
    for s in json_subjects:
        priorities = {q["priority"] for q in s["questions"]}
        assert {"must-know", "good-to-know"} <= priorities

def test_legacy_sqlite_migration_keeps_rows_and_seed_fills_priorities(json_subjects):  # D8
    conn = connect(":memory:")
    conn.executescript("""
        CREATE TABLE subjects(slug TEXT PRIMARY KEY, name TEXT NOT NULL, position INTEGER NOT NULL);
        CREATE TABLE questions(
            id TEXT PRIMARY KEY,
            subject TEXT NOT NULL REFERENCES subjects(slug),
            question TEXT NOT NULL,
            answer TEXT NOT NULL,
            position INTEGER NOT NULL,
            UNIQUE(subject, question)
        );
        INSERT INTO subjects VALUES ('os', 'OS', 2);
        INSERT INTO questions VALUES ('os-01', 'os', 'Legacy question', 'Legacy answer', 0);
    """)
    repo = SqliteQuestionRepository(conn)
    cols = {row["name"] for row in conn.execute("PRAGMA table_info(questions)")}
    assert "priority" in cols
    migrated = repo.list_by_subject("os")
    assert len(migrated) == 1 and migrated[0].id == "os-01" and migrated[0].priority == "good-to-know"

    seed(repo)
    os_expected = {q["id"]: q["priority"] for s in json_subjects if s["slug"] == "os" for q in s["questions"]}
    assert {q.id: q.priority for q in repo.list_by_subject("os")} == os_expected
