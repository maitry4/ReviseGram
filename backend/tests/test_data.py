import pytest
from seed import seed, validate

def test_every_subject_has_questions(json_subjects):  # D1
    assert json_subjects and all(s["questions"] for s in json_subjects)

def test_db_counts_match_files(repo, json_subjects):  # D1, D2
    counts = {s.slug: s.count for s in repo.list_subjects()}
    assert counts == {s["slug"]: len(s["questions"]) for s in json_subjects}

def test_no_blank_text_or_duplicates(json_subjects):  # D3, D4
    validate(json_subjects)  # raises on any blank or duplicate

def test_validate_rejects_bad_data():
    bad = [{"slug": "x", "questions": [{"id": "x-1", "question": "Q", "answer": " "}]}]
    with pytest.raises(ValueError):
        validate(bad)

def test_seed_twice_is_stable(sqlite_repo):  # D5
    first = seed(sqlite_repo)
    seed(sqlite_repo)
    assert {s.slug: s.count for s in sqlite_repo.list_subjects()} == first
