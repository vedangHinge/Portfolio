import { NavLink } from "react-router-dom";
import Container from "./Container";

const links = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-borderSoft bg-bg/80 backdrop-blur">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <NavLink to="/" className="text-sm font-semibold tracking-wide text-slate-100">
            Vedang.dev
          </NavLink>
          <div className="flex items-center gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm ${
                    isActive ? "bg-panelSoft text-white" : "text-slate-300 hover:bg-panelSoft"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </Container>
    </header>
  );
}
