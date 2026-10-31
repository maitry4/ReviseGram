import { useState } from "react";
import { IconArrow, IconBack, IconBookmark } from "../components/icons.jsx";
import Message from "../components/Message.jsx";
import QuestionFeed from "../components/QuestionFeed.jsx";
import { useBookmarks } from "../hooks/useBookmarks.js";
import { useQuestionsByIds, useSubjects } from "../hooks/useQuestions.js";
import { getBookmarkIds } from "../state/bookmarks.js";
import { themeFor, themeVars } from "../theme.js";

export default function BookmarksPage({ onBack }) {
  const [ids] = useState(getBookmarkIds); // what to load; removing a row later doesn't refetch
  const { data, loading, error } = useQuestionsByIds(ids);
  const subjects = useSubjects();
  const { isBookmarked, toggle, clear } = useBookmarks();
  const [opened, setOpened] = useState(null); // { list, index } snapshot, so the feed doesn't shift under you
  const [confirming, setConfirming] = useState(false);

  const saved = (data || []).filter((q) => isBookmarked(q.id));
  const names = Object.fromEntries((subjects.data || []).map((s) => [s.slug, s.name]));

  if (opened) {
    return <QuestionFeed title="Bookmarks" questions={opened.list} startIndex={opened.index} onBack={() => setOpened(null)} />;
  }
  return (
    <div className="bm-page">
      <div className="bm-scroll">
        <header className="bm-head">
          <button className="round" aria-label="Back" onClick={onBack}><IconBack /></button>
          <h1 className="bm-title">Bookmarks</h1>
          <p className="bm-sub">Your saved questions</p>
        </header>
        {error && <Message text="Couldn't load your bookmarks. Check the backend and try again." />}
        {!loading && !error && saved.length === 0 && <Message text="Nothing saved yet. Tap the bookmark on a question." />}
        <div className="bm-list">
          {saved.map((q, i) => (
            <div className="row" key={q.id} style={themeVars(themeFor(q.subject))}>
              <button className="row-open" onClick={() => setOpened({ list: saved, index: i })}>
                <span className="pill">{names[q.subject] || q.subject}</span>
                <span className="row-q">{q.question}</span>
                <span className="arrow-sm"><IconArrow size={18} /></span>
              </button>
              <button className="bookmark row-mark" aria-label="Bookmark" aria-pressed onClick={() => toggle(q.id)}>
                <IconBookmark filled />
              </button>
            </div>
          ))}
        </div>
      </div>
      {saved.length > 0 && (
        <button className="clear" onClick={() => (confirming ? (clear(), setConfirming(false)) : setConfirming(true))}>
          {confirming ? "Tap again to confirm" : "Clear All Bookmarks"}
        </button>
      )}
    </div>
  );
}
