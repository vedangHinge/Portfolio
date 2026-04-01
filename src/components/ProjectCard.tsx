import { Link } from "react-router-dom";
import type { Project } from "../types/project";
import Badge from "./Badge";
import ProofLinks from "./ProofLinks";
import { buttonClasses } from "./Button";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="card flex h-full flex-col gap-4 hover:border-slate-500">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <span className="rounded-full border border-borderSoft px-2.5 py-1 text-xs text-slate-300">
          {project.availability}
        </span>
      </div>

      <p className="text-sm text-slate-300">{project.oneLiner}</p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <ul className="list-disc space-y-1 pl-5 text-sm text-slate-300">
        {project.highlights.slice(0, 3).map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <ProofLinks links={project.proofLinks} />

      <div className="mt-auto pt-2">
        <Link to={`/projects/${project.slug}`} className={buttonClasses("ghost")}>
          Case Study
        </Link>
      </div>
    </article>
  );
}
