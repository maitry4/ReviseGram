from app.repositories.base import QuestionRepository

MAX_IDS = 500
MIN_QUERY_LEN = 2
SEARCH_LIMIT = 50
VALID_PRIORITIES = {"must-know", "good-to-know"}

class SubjectNotFound(Exception):
    pass

class InvalidQuery(Exception):
    pass

def _normalize_priority(priority: str | None) -> str | None:
    if priority is None:
        return None
    normalized = priority.strip().lower()
    if normalized not in VALID_PRIORITIES:
        raise InvalidQuery(f"Invalid priority: {priority}")
    return normalized

class QuestionService:
    def __init__(self, repo: QuestionRepository):
        self.repo = repo

    def subjects(self):
        return self.repo.list_subjects()

    def questions_for(self, slug: str, priority: str | None = None):
        normalized_priority = _normalize_priority(priority)
        if slug not in {s.slug for s in self.repo.list_subjects()}:
            raise SubjectNotFound(slug)
        return self.repo.list_by_subject(slug, priority=normalized_priority)

    def questions_by_ids(self, ids: list[str]):
        return self.repo.list_by_ids(ids[:MAX_IDS])

    def search_questions(self, q: str, subject: str | None = None, priority: str | None = None):
        trimmed = q.strip()
        if len(trimmed) < MIN_QUERY_LEN:
            raise InvalidQuery("Search query must be at least 2 characters")
        normalized_priority = _normalize_priority(priority)
        if subject is not None and subject not in {s.slug for s in self.repo.list_subjects()}:
            raise SubjectNotFound(subject)
        return self.repo.search(
            q=trimmed,
            subject=subject,
            priority=normalized_priority,
            limit=SEARCH_LIMIT,
        )
