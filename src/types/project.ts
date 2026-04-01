export type Availability = "Always-on" | "On-request" | "Case study";

export type ProofLinkType = "GitHub" | "Docs/OpenAPI" | "Postman" | "Screenshots";

export interface ProofLink {
  label: ProofLinkType;
  url: string;
}

export interface Project {
  slug: string;
  title: string;
  oneLiner: string;
  availability: Availability;
  tags: string[];
  highlights: string[];
  proofLinks: ProofLink[];
  problem?: string;
  solution?: string;
  architecture?: string;
  howToRun?: string;
}
