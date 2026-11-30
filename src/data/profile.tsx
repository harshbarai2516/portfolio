import type { Profile } from "../types";

export const profile: Profile = {
  name: "Harsh Barai",
  role: "Full-Stack Engineer",
  tagline: {
    lead: "I build web products that",
    words: ["think", "scale", "ship", "learn"],
  },
  bio: "Full-stack engineer building real-time, multi-user web apps with Next.js, Express and PostgreSQL. Professional experience since August 2025, plus deployed projects like OpsFlow and AlmaHotels.",
  email: "harshbarai52@gmail.com",
  education: "B.E, Pune University",
  location: "Hyderabad, India",
  timezone: "Asia/Kolkata",
  availability: { open: true, label: "Available for hire" },
  stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  socials: [
    { label: "GitHub", href: "https://github.com/harshbarai2516" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harsh-barai-86abb5185" },
  ],
};