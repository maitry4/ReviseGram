import { IconBookmark } from "../components/icons.jsx";
import Panel from "../components/Panel.jsx";
import { bookmarkTheme } from "../theme.js";

export default function Profile({ onOpenBookmarks }) {
  return (
    <main className="page">
      <h1>Profile</h1>
      <div className="list">
        <Panel name="Bookmarks" meta="Your saved questions" theme={bookmarkTheme}
          icon={<IconBookmark filled size={36} />} onClick={onOpenBookmarks} />
      </div>
    </main>
  );
}
