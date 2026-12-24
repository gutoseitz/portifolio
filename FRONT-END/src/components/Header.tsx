import { Menu, X } from "lucide-react";
import { useState } from "react";
import { profile } from "../data/profile";
import ScrollProgress from "./ScrollProgress";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "#sobre", text: "Sobre" },
  { to: "#stack", text: "Stack" },
  { to: "#projetos", text: "Projetos" },
  { to: "#terminal", text: "Terminal" },
  { to: "#contato", text: "Contato" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="bg-night/85 sticky top-0 z-20 backdrop-blur-lg"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#inicio" className="font-bold" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <div className="flex items-center gap-2">
          <nav
            id="menu"
            aria-label="Seções"
            className={`${open ? "flex" : "hidden"} border-line bg-night absolute inset-x-0 top-full flex-col border-b px-6 pb-4 md:static md:flex md:flex-row md:gap-7 md:border-0 md:bg-transparent md:p-0`}
          >
            {links.map((link) => (
              <a
                key={link.to}
                href={link.to}
                onClick={() => setOpen(false)}
                className="text-muted hover:text-ink py-3 text-lg md:text-base"
              >
                {link.text}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen(!open)}
            className="grid size-11 cursor-pointer place-items-center md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
};

export default Header;
