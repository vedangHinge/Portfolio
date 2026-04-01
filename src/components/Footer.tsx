import Container from "./Container";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-borderSoft py-8">
      <Container>
        <p className="text-sm text-slate-400">
          Freelance backend engineering. Stable APIs, clear docs, less drama.
        </p>
      </Container>
    </footer>
  );
}
