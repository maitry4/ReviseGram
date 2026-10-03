from app.repositories.base import QuestionRepository

MAX_IDS = 500

class SubjectNotFound(Exception):
    pass

class QuestionService:
    def __init__(self, repo: QuestionRepository):
        self.repo = repo

    def subjects(self):
        return self.repo.list_subjects()

    def questions_for(self, slug: str):
        if slug not in {s.slug for s in self.repo.list_subjects()}:
            raise SubjectNotFound(slug)
        return self.repo.list_by_subject(slug)

    def questions_by_ids(self, ids: list[str]):
        return self.repo.list_by_ids(ids[:MAX_IDS])
