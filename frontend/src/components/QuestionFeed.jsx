import { useEffect, useRef, useState } from "react";
import { useBookmarks } from "../hooks/useBookmarks.js";
import { useViewed } from "../hooks/useViewed.js";
import { getViewedMap } from "../state/viewed.js";
import { themeFor, themeVars } from "../theme.js";
import { IconBack, SubjectIcon } from "./icons.jsx";
import InterviewQuestionView from "./InterviewQuestionView.jsx";
import Message from "./Message.jsx";
import ProgressBar from "./ProgressBar.jsx";

export default function QuestionFeed({ title, subject, onBack, questions, loading, error, emptyText = "Nothing here yet.", startIndex = 0, filterBar = null }) {
  const [index, setIndex] = useState(startIndex);
  const ref = useRef(null);
  const { isBookmarked, toggle } = useBookmarks();
  const { mark } = useViewed();
  const list = questions || [];
  const total = list.length;

  useEffect(() => {
    setIndex(startIndex);
    if (ref.current) ref.current.scrollTop = startIndex * ref.current.clientHeight;
  }, [questions, startIndex]);
  useEffect(() => { if (list[index]) mark(list[index]); }, [index, list]);

  const onScroll = () => {
    if (ref.current.clientHeight > 0) {
      setIndex(Math.round(ref.current.scrollTop / ref.current.clientHeight));
    }
  };
  const next = () => ref.current.scrollBy?.({ top: ref.current.clientHeight, behavior: "smooth" });
  const subjectViewed = subject ? (getViewedMap()[subject.slug] || []).length : 0;
  const progressValue = subject ? subjectViewed : (total > 0 ? Math.min(index + 1, total) : 0);
  const progressMax = subject ? (subject.count ?? total) : total;

  return (
    <div className="feed-wrap">
      <header className="top">
        <button className="round" aria-label="Back" onClick={onBack}><IconBack /></button>
        <span className="top-title">{title}</span>
        <span className="top-spacer" />
      </header>
      {subject && (
        <div className="hero" style={themeVars(themeFor(subject.slug))}>
          <span className="hero-icon"><SubjectIcon slug={subject.slug} size={40} /></span>
          <div><p className="hero-name">{subject.name}</p><p className="hero-meta">{subject.count} Questions</p></div>
        </div>
      )}
      {filterBar}
      <div className="feed-progress"><ProgressBar value={progressValue} max={progressMax} /></div>
      {error && <Message text="Couldn't load questions. Check the backend and try again." />}
      {!loading && !error && total === 0 && <Message text={emptyText} />}
      <div className="feed" ref={ref} onScroll={onScroll}>
        {list.map((q, i) => (
          <InterviewQuestionView key={q.id} number={i + 1} question={q} theme={themeFor(q.subject)}
            bookmarked={isBookmarked(q.id)} onToggleBookmark={() => toggle(q.id)}
            isLast={i === total - 1} onNext={i === total - 1 ? onBack : next} />
        ))}
      </div>
    </div>
  );
}
