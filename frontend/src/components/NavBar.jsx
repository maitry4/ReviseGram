import { IconHome, IconSearch, IconUser } from "./icons.jsx";

export default function NavBar({ page, onNavigate }) {
  return (
    <nav className="nav">
      <button aria-label="Home" aria-current={page === "home"} onClick={() => onNavigate({ page: "home" })}><IconHome /></button>
      <button aria-label="Search" aria-current={page === "search"} onClick={() => onNavigate({ page: "search" })}><IconSearch /></button>
      <button aria-label="Profile" aria-current={page === "profile"} onClick={() => onNavigate({ page: "profile" })}><IconUser /></button>
    </nav>
  );
}
