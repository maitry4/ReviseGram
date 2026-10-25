import { useState } from "react";
import BookmarkButton from "./BookmarkButton.jsx";
import { IconArrow, IconBulb, IconChevron } from "./icons.jsx";
import { themeVars } from "../theme.js";

export default function InterviewQuestionView({ number, question, theme, bookmarked, onToggleBookmark, onNext, isLast }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <section className="slide" style={themeVars(theme)}>
      <div className="qpanel">
        <div className="qhead">
          <span className="pill">Q{number}</span>
          <BookmarkButton active={bookmarked} onToggle={onToggleBookmark} />
        </div>
        <p className="q">{question.question}</p>
        <button className="reveal" aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>
          <IconBulb /> {revealed ? "Hide Answer" : "Show Answer"} <IconChevron up={revealed} />
        </button>
      </div>
      {revealed && (
        <div className="answer">
          <span className="answer-label">Answer:</span>
          <p className="answer-text">{question.answer}</p>
        </div>
      )}
      <button className="next" onClick={onNext}>
        {isLast ? "Done" : <><IconArrow /> Next Question</>}
      </button>
    </section>
  );
}
