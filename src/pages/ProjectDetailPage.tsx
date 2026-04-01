import { Link, useParams } from "react-router-dom";
import Container from "../components/Container";
import Badge from "../components/Badge";
import ProofLinks from "../components/ProofLinks";
import { projects } from "../data/projects";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <Container>
        <div className="card">
          <h1 className="text-xl font-semibold">Project not found</h1>
          <Link to="/projects" className="mt-4 inline-block text-accentSoft hover:text-accent">
            Back to projects
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <article className="space-y-6">
        <header className="card space-y-4">
          <p className="text-sm text-accentSoft">{project.availability}</p>
          <h1 className="text-3xl font-bold">{project.title}</h1>
          <p className="text-slate-300">{project.oneLiner}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          <ProofLinks links={project.proofLinks} />
        </header>

        <section className="card">
          <h2 className="mb-3 text-xl font-semibold">Highlights</h2>
          <ul className="list-disc space-y-2 pl-5 text-slate-300">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {project.problem && (
          <section className="card">
            <h2 className="mb-2 text-xl font-semibold">Problem</h2>
            <p className="text-slate-300">{project.problem}</p>
          </section>
        )}

        {project.solution && (
          <section className="card">
            <h2 className="mb-2 text-xl font-semibold">Solution</h2>
            <p className="text-slate-300">{project.solution}</p>
          </section>
        )}

        {project.architecture && (
          <section className="card">
            <h2 className="mb-2 text-xl font-semibold">Architecture</h2>
            <p className="text-slate-300">{project.architecture}</p>
          </section>
        )}

        {project.howToRun && (
          <section className="card">
            <h2 className="mb-2 text-xl font-semibold">How to Run</h2>
            <pre className="overflow-x-auto rounded-xl bg-bg p-4 text-sm text-slate-300">{project.howToRun}</pre>
          </section>
        )}
      </article>
    </Container>
  );
}
