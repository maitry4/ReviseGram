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

    def list_by_subject(self, slug):
        return sorted(self.data[slug][2], key=lambda q: q.position)

    def list_by_ids(self, ids):
        wanted = set(ids)
        return [q for _, (_, _, qs) in sorted(self.data.items(), key=lambda kv: kv[1][1])
                for q in sorted(qs, key=lambda q: q.position) if q.id in wanted]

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
