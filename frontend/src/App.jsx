import { useState } from "react";
import NavBar from "./components/NavBar.jsx";
import BookmarksPage from "./pages/BookmarksPage.jsx";
import Home from "./pages/Home.jsx";
import Profile from "./pages/Profile.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import SubjectPage from "./pages/SubjectPage.jsx";

export default function App() {
  const [view, setView] = useState({ page: "home" });
  const home = () => setView({ page: "home" });
  const profile = () => setView({ page: "profile" });
  return (
    <div className="app">
      {view.page === "home" && <Home onSelectSubject={(subject) => setView({ page: "subject", subject })} />}
      {view.page === "subject" && <SubjectPage key={view.subject.slug} subject={view.subject} onBack={home} />}
      {view.page === "search" && <SearchPage />}
      {view.page === "profile" && <Profile onOpenBookmarks={() => setView({ page: "bookmarks" })} />}
      {view.page === "bookmarks" && <BookmarksPage onBack={profile} />}
      {(view.page === "home" || view.page === "search" || view.page === "profile") && (
        <NavBar page={view.page} onNavigate={setView} />
      )}
    </div>
  );
}
