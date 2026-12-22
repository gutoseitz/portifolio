import { Link, NavLink } from "react-router";
import { profile } from "../data/profile";

const links = [
  { to: "/", text: "Início" },
  { to: "/projects", text: "Projetos" },
  { to: "/contact", text: "Contato" },
];

const Header = () => {
  return (
    <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-6">
      <Link to="/" className="font-bold">
        {profile.name}
      </Link>
      <nav className="flex gap-6 font-mono text-sm">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `hover:text-accent border-b-2 py-1 ${isActive ? "border-accent" : "border-transparent"}`
            }
          >
            {link.text}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};

export default Header;
