import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "project-1",
    title: "Distributed Task Scheduler",
    type: "open-source",
    description:
      "A fault-tolerant distributed task scheduler with priority queues, retry policies, and a real-time monitoring dashboard.",
    techStack: ["Go", "Redis", "PostgreSQL", "React", "Docker"],
    githubUrl: "https://github.com/vishnutej/task-scheduler",
    featured: true,
    year: 2023,
    status: "active",
  },
  {
    id: "project-2",
    title: "API Gateway Middleware",
    type: "open-source",
    description:
      "Lightweight, composable Node.js middleware for rate limiting, auth, and request tracing.",
    techStack: ["TypeScript", "Node.js", "Redis"],
    githubUrl: "https://github.com/vishnutej/api-gateway",
    featured: false,
    year: 2022,
    status: "active",
  },
  {
    id: "project-3",
    title: "SaaS Analytics Platform",
    type: "work",
    description:
      "Customer-facing analytics dashboard processing 10M+ events/day with real-time charts and export capabilities.",
    techStack: ["React", "Python", "ClickHouse", "Apache Kafka"],
    featured: false,
    year: 2021,
    status: "archived",
  },
  {
    id: "project-4",
    title: "Personal Finance Tracker",
    type: "side-project",
    description:
      "A privacy-first personal finance app with automated categorisation and monthly reports, built for fun.",
    techStack: ["Next.js", "TypeScript", "SQLite", "Tailwind CSS"],
    githubUrl: "https://github.com/vishnutej/finance-tracker",
    liveUrl: "https://finance.vishnutej.dev",
    featured: false,
    year: 2024,
    status: "in-progress",
  },
];
