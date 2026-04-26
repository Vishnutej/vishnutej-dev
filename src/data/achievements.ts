import type { Achievement } from "@/lib/types";

export const achievements: Achievement[] = [
  {
    id: "aws-saa",
    category: "certification",
    title: "AWS Certified Solutions Architect — Associate",
    issuer: "Amazon Web Services",
    year: 2021,
    month: 3,
    url: "https://aws.amazon.com/certification/",
    description: "Cloud architecture across compute, storage, networking, and security.",
    iconName: "Cloud",
  },
  {
    id: "best-engineer",
    category: "award",
    title: "Engineer of the Year",
    issuer: "Previous Company",
    year: 2021,
    description:
      "Recognised for significant impact on platform reliability and team mentorship.",
    iconName: "Trophy",
  },
  {
    id: "open-source-contrib",
    category: "milestone",
    title: "1,000+ GitHub Stars",
    issuer: "GitHub",
    year: 2023,
    description: "Accumulated 1,000+ stars across open-source projects.",
    iconName: "Star",
  },
  {
    id: "talk-2022",
    category: "speaking",
    title: "Scaling Node.js Microservices",
    issuer: "NodeConf India 2022",
    year: 2022,
    description:
      "Delivered a 30-minute talk on real-world patterns for scaling Node.js services.",
    iconName: "Mic",
  },
  {
    id: "article-1",
    category: "publication",
    title: "Why I Moved from REST to gRPC",
    issuer: "dev.to",
    year: 2022,
    url: "https://dev.to/vishnutej",
    description: "Top article of the week with 12k+ reads.",
    iconName: "FileText",
  },
];
