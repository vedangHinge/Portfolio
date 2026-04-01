import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    slug: "quizzler-backend-microservices",
    title: "Quizzler Backend (Microservices)",
    oneLiner: "Quiz platform backend split into focused services, because monoliths are great until they are not.",
    availability: "Case study",
    tags: ["Node.js", "Express", "Docker", "API Gateway", "Service Discovery", "Auth"],
    highlights: [
      "API Gateway handles auth, routing, and request shaping for client simplicity.",
      "Service discovery keeps internal service communication dynamic and resilient.",
      "Dedicated auth service with token issuance and verification.",
      "Separated quiz, user, and results services for clearer boundaries and scaling.",
      "Containerized setup for predictable local and CI environments."
    ],
    proofLinks: [
      { label: "GitHub", url: "https://github.com/your-username/quizzler-backend" },
      { label: "Docs/OpenAPI", url: "https://example.com/quizzler/openapi" },
      { label: "Postman", url: "https://example.com/quizzler/postman" },
      { label: "Screenshots", url: "https://example.com/quizzler/screenshots" }
    ],
    problem:
      "Needed a backend that could evolve quickly across auth, quizzes, and analytics without stepping on itself every sprint.",
    solution:
      "Built a microservices setup with a gateway front-door, centralized auth flow, and independently deployable domain services.",
    architecture:
      "Client -> API Gateway -> Auth Service / Quiz Service / User Service / Results Service -> DB per service pattern.",
    howToRun:
      "Clone repo, set env vars, run docker compose up --build, then hit gateway docs at /docs."
  },
  {
    slug: "auth-rbac-api",
    title: "Authentication & Authorization API",
    oneLiner: "A clean auth API with JWT, RBAC, Swagger docs, and tests that actually run.",
    availability: "On-request",
    tags: ["TypeScript", "JWT", "RBAC", "Swagger", "Testing", "PostgreSQL"],
    highlights: [
      "JWT access/refresh token flow with secure rotation strategy.",
      "Role-based access control with policy middleware.",
      "OpenAPI/Swagger-first docs for faster client integration.",
      "Test coverage for core auth and permission paths.",
      "Production-minded validation, logging, and error handling."
    ],
    proofLinks: [
      { label: "GitHub", url: "https://github.com/your-username/auth-rbac-api" },
      { label: "Docs/OpenAPI", url: "https://example.com/auth/openapi" },
      { label: "Postman", url: "https://example.com/auth/postman" }
    ],
    architecture:
      "REST API + PostgreSQL + Redis (token/session support) with layered service architecture."
  },
  {
    slug: "url-shortener",
    title: "URL Shortener",
    oneLiner: "Short links, redirect analytics, and abuse controls without turning into a spam cannon.",
    availability: "Always-on",
    tags: ["Node.js", "Redis", "Rate Limiting", "Caching", "Analytics"],
    highlights: [
      "Fast redirect path with Redis caching for hot links.",
      "Rate limiting at API edges to reduce abuse and brute-force traffic.",
      "Click analytics with source tracking and time-window aggregation.",
      "Slug collision prevention and optional custom aliases.",
      "Background cleanup jobs for stale records."
    ],
    proofLinks: [
      { label: "GitHub", url: "https://github.com/your-username/url-shortener" },
      { label: "Postman", url: "https://example.com/shortener/postman" },
      { label: "Screenshots", url: "https://example.com/shortener/screenshots" }
    ],
    problem:
      "Needed a lightweight service with reliable redirects and useful analytics, not just a DB table and hope.",
    solution:
      "Designed low-latency redirect flow with cache-first lookup, plus observability hooks for usage metrics."
  }
];

// TODO (customize next):
// 1) Replace placeholder domain + email in Contact page.
// 2) Replace all proofLinks with real GitHub/docs/Postman/screenshot URLs.
// 3) Add hosted demo links where applicable.
// 4) Add real architecture screenshots and API examples.
