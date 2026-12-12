from fastapi import APIRouter, Depends, HTTPException
from app.database import connect
from app.repositories.sqlite_repo import SqliteQuestionRepository
from app.schemas import InterviewQuestion, Subject
from app.services.question_service import InvalidQuery, QuestionService, SubjectNotFound

router = APIRouter(prefix="/api")

def get_question_service():
    conn = connect()
    try:
        yield QuestionService(SqliteQuestionRepository(conn))
    finally:
        conn.close()

@router.get("/subjects", response_model=list[Subject])
def subjects(service: QuestionService = Depends(get_question_service)):
    return service.subjects()

@router.get("/questions", response_model=list[InterviewQuestion])
def questions(
    subject: str | None = None,
    ids: str | None = None,
    q: str | None = None,
    priority: str | None = None,
    service: QuestionService = Depends(get_question_service),
):
    # Bookmarks live in the browser, so it sends the ids it saved.
    if ids is not None:
        return service.questions_by_ids([i for i in ids.split(",") if i])
    if q is None and subject is None:
        raise HTTPException(400, "Provide subject, ids, or q")
    try:
        if q is not None:
            return service.search_questions(q=q, subject=subject, priority=priority)
        return service.questions_for(subject, priority=priority)
    except InvalidQuery as exc:
        raise HTTPException(400, str(exc))
    except SubjectNotFound:
        raise HTTPException(404, f"Unknown subject: {subject}")
