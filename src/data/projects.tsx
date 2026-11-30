import type { ProjectsData } from "../types";

// `featured: true` ones get the big stacked story cards (keep it to 4-5);
// the rest go to the Archive. Empty/missing links are hidden automatically.
export const projects: ProjectsData = {
  lead: "Four dive sites worth charting, and the rest of the archive on the seabed below.",
  projects: [
    {
      slug: "opsflow",
      title: "OpsFlow",
      headline: "One system for the orders, invoices and stock a distributor runs on.",
      summary:
        "A deployed full-stack operations platform for small steel, cement and hardware distributors. It connects customers, products, inventory, orders, invoices and payments, with JWT auth in HTTP-only cookies and role-based access (Admin, Manager, Employee, Viewer) enforced in API middleware. A dashboard tracks revenue, outstanding balances, order status and low-stock products.",
      year: "2026",
      category: "Web",
      stack: ["Next.js", "TypeScript", "Express", "Prisma", "PostgreSQL"],
      featured: true,
      status: "Shipped",
      metrics: [
        { label: "Role", value: "Full-stack" },
        { label: "Roles", value: "4 access levels" },
        { label: "Type", value: "Business platform" },
      ],
      links: {
        live: "https://opsflow-nine-alpha.vercel.app",
        code: "https://github.com/harshbarai2516/opsflow",
      },
      visual: "dashboard",
    },
    {
      slug: "almahotels",
      title: "AlmaHotels",
      headline: "Find the stay by country, save the ones you love.",
      summary:
        "A responsive hotel discovery app with country-based browsing, detailed hotel pages with amenities, a featured-hotels carousel and a paginated blog. State runs on Redux Toolkit and Context API, with a localStorage wishlist and a dark-mode toggle.",
      year: "2026",
      category: "Web",
      stack: ["React", "Vite", "Tailwind CSS", "Redux Toolkit", "React Router"],
      featured: true,
      status: "Shipped",
      metrics: [
        { label: "Role", value: "Solo" },
        { label: "State", value: "Redux Toolkit" },
        { label: "Type", value: "Discovery app" },
      ],
      links: {
        live: "https://almahotels.vercel.app",
        code: "https://github.com/harshbarai2516/almahotels",
      },
      visual: "cards",
    },
    {
      slug: "realtime-games",
      title: "Real-time Games",
      headline: "Every player sees the result the moment it happens.",
      summary:
        "Casino-style and lottery web games built for clients, including a 2D lottery game, roulette and a card game. Next.js frontends talk to an Express.js backend over WebSockets so game state and results update live for every connected player. Shipped through GitHub-based CI/CD. Client work, so the code is private.",
      year: "2026",
      category: "Web",
      stack: ["Next.js", "Express.js", "WebSockets", "CI/CD"],
      featured: true,
      status: "Shipped",
      metrics: [
        { label: "Role", value: "Full-stack" },
        { label: "Games", value: "3 titles" },
        { label: "Type", value: "Real-time" },
      ],
      links: {},
      visual: "chat",
    },
    {
      slug: "job-intelligence",
      title: "Job Intelligence Pipeline",
      headline: "Job postings in, ranked skills and best-fit roles out.",
      summary:
        "A Python ETL pipeline that collects postings from public job-board APIs, removes duplicates and stores them in SQL. Each posting is scored against role profiles with skill-match and experience filters, and an optional LLM step drafts outreach from verified facts. The analysis ranks the most requested skills.",
      year: "2026",
      category: "AI",
      stack: ["Python", "SQL", "SQLite", "LLM API"],
      featured: true,
      status: "Shipped",
      metrics: [
        { label: "Role", value: "Solo" },
        { label: "Stage", value: "ETL + scoring" },
        { label: "Type", value: "Data pipeline" },
      ],
      links: {},
      visual: "graph",
    },

    // ---- The Archive (not featured) ----
    {
      slug: "portfolio",
      title: "This Portfolio",
      headline: "",
      summary:
        "An interactive ocean-dive portfolio with a scroll-linked SVG path, depth gauge, canvas cursor effect and stacked project cards. Typed data-access functions let content move to a backend without touching components; respects reduced-motion and keyboard navigation.",
      year: "2026",
      category: "Web",
      stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
      featured: false,
      status: "Shipped",
      metrics: [],
      links: { code: "https://github.com/harshbarai2516/portfolio" },
      visual: "cards",
    },
  ],
};
