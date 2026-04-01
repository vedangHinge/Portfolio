import { Link } from "react-router-dom";
import Container from "../components/Container";
import { buttonClasses } from "../components/Button";
import ProjectGrid from "../components/ProjectGrid";
import { projects } from "../data/projects";

export default function HomePage() {
  return (
    <Container>
      <section className="grid gap-6 rounded-2xl border border-borderSoft bg-panel p-6 md:grid-cols-2 md:p-10">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-widest text-accentSoft">Freelance Backend Developer</p>
          <h1 className="text-3xl font-bold leading-tight md:text-4xl">
            I build backend systems that survive real traffic, not just demo day.
          </h1>
          <p className="text-slate-300">
            APIs, auth, data workflows, and architecture that won’t collapse the minute users show up.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/projects" className={buttonClasses("primary")}>
              See Projects
            </Link>
            <Link to="/contact" className={buttonClasses("ghost")}>
              Hire Me
            </Link>
          </div>
        </div>

        <div className="card flex items-center justify-center bg-panelSoft">
          <svg viewBox="0 0 320 200" className="h-48 w-full max-w-sm" aria-hidden>
            <rect x="20" y="20" width="280" height="160" rx="16" fill="#0B1020" stroke="#25304A" />
            <circle cx="70" cy="70" r="12" fill="#4F7CFF" />
            <rect x="95" y="62" width="135" height="16" rx="8" fill="#1E2A45" />
            <rect x="50" y="100" width="220" height="12" rx="6" fill="#1E2A45" />
            <rect x="50" y="122" width="180" height="12" rx="6" fill="#1E2A45" />
          </svg>
        </div>
      </section>

      <section className="mt-10 space-y-4">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold">Featured Work</h2>
          <Link to="/projects" className="text-sm text-accentSoft hover:text-accent">
            View all
          </Link>
        </div>
        <ProjectGrid projects={projects.slice(0, 3)} />
      </section>
    </Container>
  );
}
