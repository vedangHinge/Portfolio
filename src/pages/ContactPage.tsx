import Container from "../components/Container";

export default function ContactPage() {
  return (
    <Container>
      <section className="card space-y-4">
        <h1 className="text-3xl font-bold">Contact</h1>
        <p className="text-slate-300">
          Got an API to build, auth to untangle, or backend debt to clean up? Let’s talk scope, timeline, and outcomes.
        </p>
        <div className="space-y-2 text-sm text-slate-200">
          <p>
            Email:{" "}
            <a className="text-accentSoft hover:text-accent" href="mailto:hello@yourdomain.dev">
              hello@yourdomain.dev
            </a>
          </p>
          <p>
            GitHub:{" "}
            <a
              className="text-accentSoft hover:text-accent"
              href="https://github.com/your-username"
              target="_blank"
              rel="noreferrer"
            >
              github.com/your-username
            </a>
          </p>
          <p>
            LinkedIn:{" "}
            <a
              className="text-accentSoft hover:text-accent"
              href="https://linkedin.com/in/your-profile"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/your-profile
            </a>
          </p>
        </div>
      </section>
    </Container>
  );
}
