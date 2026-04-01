import Container from "../components/Container";
import ProjectGrid from "../components/ProjectGrid";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  return (
    <Container>
      <section className="mb-6">
        <h1 className="text-3xl font-bold">Projects</h1>
        <p className="mt-2 text-slate-300">
          Real backend work: APIs, auth, service architecture, and production-minded engineering.
        </p>
      </section>
      <ProjectGrid projects={projects} />
    </Container>
  );
}
