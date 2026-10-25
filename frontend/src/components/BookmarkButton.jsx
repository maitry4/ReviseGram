import { IconBookmark } from "./icons.jsx";

export default function BookmarkButton({ active, onToggle }) {
  return (
    <button className="bookmark" aria-label="Bookmark" aria-pressed={active} onClick={onToggle}>
      <IconBookmark filled={active} />
    </button>
  );
}
