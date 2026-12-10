from pydantic import BaseModel

class Subject(BaseModel):
    slug: str
    name: str
    count: int

class InterviewQuestion(BaseModel):
    id: str
    subject: str
    question: str
    answer: str
    position: int
    priority: str
