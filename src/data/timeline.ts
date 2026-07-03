import type { TimelineEvent } from "@/lib/types";

export const timelineEvents: TimelineEvent[] = [
  {
    id: "current-role",
    type: "work",
    title: "Senior Software Developer",
    organization: "Your Current Company",
    organizationUrl: "https://example.com",
    startDate: "2022-01",
    isCurrent: true,
    location: "Remote",
    description:
      "Leading development of scalable backend services and mentoring junior engineers across the full delivery lifecycle.",
    highlights: [
      "Architected a microservices migration that reduced latency by 40%",
      "Led a team of 5 engineers across 3 time zones",
      "Introduced observability tooling (OpenTelemetry) across 12 services",
      "Drove adoption of TypeScript across the frontend monorepo",
    ],
    skills: ["TypeScript", "Node.js", "AWS", "PostgreSQL", "Docker"],
  },
  {
    id: "mid-role",
    type: "work",
    title: "Software Developer",
    organization: "Previous Company",
    organizationUrl: "https://example.com",
    startDate: "2019-06",
    endDate: "2021-12",
    location: "Hybrid",
    description:
      "Developed and maintained full-stack features for a SaaS product serving 100k+ users.",
    highlights: [
      "Built a real-time notification system using WebSockets",
      "Reduced API response times by 60% via caching and query optimisation",
      "Shipped a customer-facing analytics dashboard from design to deploy",
    ],
    skills: ["React", "Python", "Django", "Redis", "PostgreSQL"],
  },
  {
    id: "first-role",
    type: "work",
    title: "Junior Developer",
    organization: "First Company",
    startDate: "2017-07",
    endDate: "2019-05",
    location: "On-site",
    description:
      "Contributed to internal tooling and customer-facing web applications in an agile team.",
    highlights: [
      "Developed internal admin dashboards using React and REST APIs",
      "Automated deployment pipelines reducing release time by 50%",
    ],
    skills: ["JavaScript", "React", "Node.js", "MySQL"],
  },
  {
    id: "aws-cert",
    type: "certification",
    title: "AWS Certified Solutions Architect — Associate",
    organization: "Amazon Web Services",
    organizationUrl: "https://aws.amazon.com/certification/",
    startDate: "2021-03",
    description:
      "Validated cloud architecture skills across compute, storage, networking, and security on AWS.",
    logoUrl: "/logos/aws.svg",
  },
  {
    id: "bachelors",
    type: "education",
    title: "B.Tech in Computer Science & Engineering",
    organization: "Your University",
    startDate: "2013-07",
    endDate: "2017-05",
    location: "India",
    description:
      "Studied core computer science fundamentals including algorithms, data structures, operating systems, and distributed systems.",
    highlights: [
      "Graduated with First Class Honours",
      "Final year project: Distributed task scheduler using Go",
    ],
    logoUrl: "/logos/university.png",
  },
];
