import type { ProofLink } from "../types/project";

interface ProofLinksProps {
  links: ProofLink[];
}

export default function ProofLinks({ links }: ProofLinksProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={`${link.label}-${link.url}`}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-borderSoft bg-panelSoft px-3 py-1.5 text-xs text-slate-200 hover:border-accent"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
