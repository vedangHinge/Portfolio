import Container from "../components/Container";

export default function AboutPage() {
  return (
    <Container>
      <section className="card space-y-4">
        <h1 className="text-3xl font-bold">About</h1>
        <p className="text-slate-300">
          I’m a freelance backend developer focused on API design, auth systems, and architecture that stays maintainable
          after version one.
        </p>
        <p className="text-slate-300">
          I like clean contracts, strong validation, and logs that explain what happened instead of just panicking in JSON.
          If your backend is currently “working somehow,” I can help turn that into “working reliably.”
        </p>
      </section>
    </Container>
  );
}
