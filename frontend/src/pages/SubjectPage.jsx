import QuestionFeed from "../components/QuestionFeed.jsx";
import { useQuestionsBySubject } from "../hooks/useQuestions.js";

export default function SubjectPage({ subject, onBack }) {
  const { data, loading, error } = useQuestionsBySubject(subject.slug);
  return <QuestionFeed title={subject.name} subject={subject} onBack={onBack}
    questions={data} loading={loading} error={error} />;
}
