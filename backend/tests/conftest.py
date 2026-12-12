import pytest
from fastapi.testclient import TestClient
from app.database import connect
from app.main import app
from app.repositories.base import QuestionRepository, QuestionWriter
from app.repositories.sqlite_repo import SqliteQuestionRepository
from app.routers.questions import get_question_service
from app.schemas import Subject
from app.services.question_service import QuestionService
from seed import load_subjects, seed

class InMemoryQuestionRepository(QuestionRepository, QuestionWriter):
    def __init__(self):
        self.data = {}  # slug -> (name, order, questions)

    def list_subjects(self):
        return [Subject(slug=k, name=v[0], count=len(v[2])) for k, v in sorted(self.data.items(), key=lambda kv: kv[1][1])]

    def list_by_subject(self, slug, priority=None):
        qs = self.data[slug][2]
        if priority is not None:
            qs = [q for q in qs if q.priority == priority]
        return sorted(qs, key=lambda q: q.position)

    def list_by_ids(self, ids):
        wanted = set(ids)
        return [q for _, (_, _, qs) in sorted(self.data.items(), key=lambda kv: kv[1][1])
                for q in sorted(qs, key=lambda q: q.position) if q.id in wanted]

    def search(self, q=None, subject=None, priority=None, limit=50):
        needle = q.lower() if q is not None else None
        results = []
        for slug, (_, _, qs) in sorted(self.data.items(), key=lambda kv: kv[1][1]):
            if subject is not None and slug != subject:
                continue
            for item in sorted(qs, key=lambda item: item.position):
                if priority is not None and item.priority != priority:
                    continue
                if needle is not None and needle not in item.question.lower() and needle not in item.answer.lower():
                    continue
                results.append(item)
                if len(results) >= limit:
                    return results
        return results

    def replace_subject(self, slug, name, order, questions):
        self.data[slug] = (name, order, list(questions))

@pytest.fixture
def sqlite_repo():
    return SqliteQuestionRepository(connect(":memory:"))

@pytest.fixture(params=["memory", "sqlite"])
def repo(request):
    r = InMemoryQuestionRepository() if request.param == "memory" else SqliteQuestionRepository(connect(":memory:", check_same_thread=False))
    seed(r)
    return r

@pytest.fixture
def client(repo):
    app.dependency_overrides[get_question_service] = lambda: QuestionService(repo)
    yield TestClient(app)
    app.dependency_overrides.clear()

@pytest.fixture
def json_subjects():
    return load_subjects()
