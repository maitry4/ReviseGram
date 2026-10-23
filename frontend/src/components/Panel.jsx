import { IconArrow } from "./icons.jsx";
import ProgressBar from "./ProgressBar.jsx";
import { themeVars } from "../theme.js";

export default function Panel({ name, meta, theme, icon, progress, onClick }) {
  return (
    <button className="panel" style={themeVars(theme)} onClick={onClick}>
      <span className="panel-icon">{icon}</span>
      <span className="panel-text">
        <span className="panel-name">{name}</span>
        <span className="panel-meta">{meta}</span>
      </span>
      <span className="arrow"><IconArrow /></span>
      {progress && <ProgressBar value={progress.value} max={progress.max} />}
    </button>
  );
}
