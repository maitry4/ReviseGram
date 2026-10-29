import { useState } from "react";
import { SubjectIcon } from "../components/icons.jsx";
import Message from "../components/Message.jsx";
import Panel from "../components/Panel.jsx";
import { useSubjects } from "../hooks/useQuestions.js";
import { getViewedMap } from "../state/viewed.js";
import { themeFor } from "../theme.js";

export default function Home({ onSelectSubject }) {
  const { data, error } = useSubjects();
  const [viewed] = useState(getViewedMap);
  if (error) return <Message text="Can't reach the server. Start the backend and refresh." />;
  return (
    <main className="page">
      <p className="eyebrow">Ready to revise?</p>
      <h1>ReviseGram</h1>
      <div className="list">
        {(data || []).map((s) => (
          <Panel key={s.slug} name={s.name} meta={`${s.count} Questions`} theme={themeFor(s.slug)}
            icon={<SubjectIcon slug={s.slug} size={40} />}
            progress={{ value: Math.min((viewed[s.slug] || []).length, s.count), max: s.count }}
            onClick={() => onSelectSubject(s)} />
        ))}
      </div>
    </main>
  );
}
