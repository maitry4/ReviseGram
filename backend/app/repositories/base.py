from abc import ABC, abstractmethod
from app.schemas import InterviewQuestion, Subject

class QuestionRepository(ABC):
    """Read side: what the API needs."""
    @abstractmethod
    def list_subjects(self) -> list[Subject]: ...
    @abstractmethod
    def list_by_subject(self, slug: str, priority: str | None = None) -> list[InterviewQuestion]: ...
    @abstractmethod
    def list_by_ids(self, ids: list[str]) -> list[InterviewQuestion]: ...
    @abstractmethod
    def search(
        self,
        q: str | None = None,
        subject: str | None = None,
        priority: str | None = None,
        limit: int = 50,
    ) -> list[InterviewQuestion]: ...

class QuestionWriter(ABC):
    """Write side: what seeding needs. Kept separate so the API never sees it."""
    @abstractmethod
    def replace_subject(self, slug: str, name: str, order: int, questions: list[InterviewQuestion]) -> None: ...
