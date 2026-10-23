import { IconHome, IconUser } from "./icons.jsx";

export default function NavBar({ page, onNavigate }) {
  return (
    <nav className="nav">
      <button aria-label="Home" aria-current={page === "home"} onClick={() => onNavigate({ page: "home" })}><IconHome /></button>
      <button aria-label="Profile" aria-current={page === "profile"} onClick={() => onNavigate({ page: "profile" })}><IconUser /></button>
    </nav>
  );
}
