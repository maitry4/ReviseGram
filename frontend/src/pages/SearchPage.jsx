import { useState } from "react";
import Chip from "../components/Chip.jsx";
import { IconArrow } from "../components/icons.jsx";
import Message from "../components/Message.jsx";
import QuestionFeed from "../components/QuestionFeed.jsx";
import { useSubjects } from "../hooks/useQuestions.js";
import { useSearch } from "../hooks/useSearch.js";
import { themeFor, themeVars } from "../theme.js";

const PRIORITIES = [
  { value: null, label: "All" },
  { value: "must-know", label: "Must-know" },
  { value: "good-to-know", label: "Good-to-know" },
];

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState(null);
  const [priority, setPriority] = useState(null);
  const [opened, setOpened] = useState(null);

  const subjects = useSubjects();
  const { data, error, loading } = useSearch({ q, subject, priority });

  const subjectList = subjects.data || [];
  const names = Object.fromEntries(subjectList.map((s) => [s.slug, s.name]));
  const trimmed = q.trim();

  if (opened) {
    return (
      <div className="search-feed">
        <QuestionFeed
          title="Search"
          questions={opened.list}
          startIndex={opened.index}
          onBack={() => setOpened(null)}
        />
      </div>
    );
  }

  return (
    <div className="page">
      <p className="eyebrow">Find questions</p>
      <h1>Search</h1>
      <div className="search-controls">
        <input
          type="search"
          className="search-input"
          aria-label="Search Interview Questions"
          placeholder="Search questions or answers..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="chips" role="group" aria-label="Filter by Subject">
          <Chip label="All" pressed={subject === null} onClick={() => setSubject(null)} />
          {subjectList.map((s) => (
            <Chip
              key={s.slug}
              label={s.name}
              pressed={subject === s.slug}
              onClick={() => setSubject((cur) => (cur === s.slug ? null : s.slug))}
            />
          ))}
        </div>
        <div className="chips" role="group" aria-label="Filter by Priority">
          {PRIORITIES.map((p) => (
            <Chip
              key={p.label}
              label={p.label}
              pressed={priority === p.value}
              onClick={() => setPriority(p.value)}
            />
          ))}
        </div>
      </div>

      {trimmed.length < 2 && <Message text="Type at least 2 characters to search." />}
      {trimmed.length >= 2 && error && <Message text="Couldn't load questions. Check the backend and try again." />}
      {trimmed.length >= 2 && loading && <Message text="Searching..." />}
      {trimmed.length >= 2 && !loading && !error && data && data.length === 0 && <Message text="No matches" />}

      {trimmed.length >= 2 && !loading && !error && data && data.length > 0 && (
        <div className="search-list">
          {data.map((item, i) => (
            <div className="row" key={item.id} style={themeVars(themeFor(item.subject))}>
              <button
                type="button"
                className="row-open search-row-open"
                onClick={() => setOpened({ list: data, index: i })}
              >
                <div className="search-tags">
                  <span className="pill">{names[item.subject] || item.subject}</span>
                  <span className="priority-badge">
                    {item.priority === "must-know" ? "Must-know" : "Good-to-know"}
                  </span>
                </div>
                <span className="row-q">{item.question}</span>
                <span className="arrow-sm"><IconArrow size={18} /></span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
