import { useState } from "react";
import Chip from "../components/Chip.jsx";
import QuestionFeed from "../components/QuestionFeed.jsx";
import { useQuestionsBySubject } from "../hooks/useQuestions.js";

export default function SubjectPage({ subject, onBack }) {
  const [mustKnowOnly, setMustKnowOnly] = useState(false);
  const priority = mustKnowOnly ? "must-know" : null;
  const { data, loading, error } = useQuestionsBySubject(subject.slug, priority);
  const filterBar = (
    <div className="subject-filter">
      <Chip
        label="Must-know"
        pressed={mustKnowOnly}
        onClick={() => setMustKnowOnly((current) => !current)}
      />
    </div>
  );
  return (
    <QuestionFeed
      title={subject.name}
      subject={subject}
      onBack={onBack}
      questions={data}
      loading={loading}
      error={error}
      filterBar={filterBar}
    />
  );
}
