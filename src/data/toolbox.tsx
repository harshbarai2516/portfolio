import type { Toolbox } from "../types";

export const toolbox: Toolbox = {
  headline: "The gear I carry down, and why I trust it.",
  groups: [
    {
      title: "Frontend",
      creature: "lanternfish",
      depth: 240,
      blurb: "Interfaces that feel fast and look intentional.",
      tools: [
        { name: "Next.js", note: "App Router, server components, routing" },
        { name: "React", note: "Composable UI and state" },
        { name: "TypeScript", note: "Typed data from API to component" },
        { name: "Tailwind CSS", note: "Design tokens and quick iteration" },
        { name: "Framer Motion", note: "Purposeful, consistent motion" },
      ],
    },
    {
      title: "Backend",
      creature: "anglerfish",
      depth: 480,
      blurb: "Simple, reliable logic behind the screen.",
      tools: [
        { name: "Node.js", note: "APIs and server-side logic" },
        { name: "REST APIs", note: "Clean contracts between front and back" },
        { name: "PostgreSQL", note: "Relational data modelling" },
        { name: "Express.js", note: "Typed APIs, middleware, RBAC" },
        { name: "Prisma", note: "Schemas and migrations" },
        { name: "WebSockets", note: "Live, real-time game state" },
      ],
    },
    {
      title: "AI",
      creature: "jellyfish",
      depth: 680,
      blurb: "Using models as a product feature, not a gimmick.",
      tools: [
        { name: "Claude API", note: "Chat, tool use and streaming" },
        { name: "Prompt design", note: "Reliable, testable instructions" },
        { name: "RAG", note: "Grounding answers in your own data" },
      ],
    },
    {
      title: "Workflow",
      creature: "octopus",
      depth: 880,
      blurb: "How the work gets shipped.",
      tools: [
        { name: "Git & GitHub", note: "Team workflows and CI/CD" },
        { name: "VS Code", note: "Daily editor" },
        { name: "Vercel", note: "Deploys and previews" },
        { name: "Render", note: "API and database hosting" },
      ],
    },
  ],
  learning: ["Agents", "Vector databases", "Testing", "System design"],
};