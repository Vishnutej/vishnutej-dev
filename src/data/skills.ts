import type { SkillCategory } from "@/lib/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    icon: "Code2",
    skills: [
      { name: "TypeScript", level: 5, yearsOfExperience: 5 },
      { name: "JavaScript", level: 5, yearsOfExperience: 7 },
      { name: "Python", level: 4, yearsOfExperience: 4 },
      { name: "Go", level: 3, yearsOfExperience: 2 },
      { name: "SQL", level: 4, yearsOfExperience: 6 },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    icon: "Layers",
    skills: [
      { name: "React", level: 5, yearsOfExperience: 6 },
      { name: "Next.js", level: 5, yearsOfExperience: 4 },
      { name: "Node.js", level: 5, yearsOfExperience: 6 },
      { name: "Django", level: 4, yearsOfExperience: 3 },
      { name: "FastAPI", level: 3, yearsOfExperience: 2 },
    ],
  },
  {
    id: "tools",
    label: "Tools & DevOps",
    icon: "Wrench",
    skills: [
      { name: "Docker", level: 4, yearsOfExperience: 4 },
      { name: "Kubernetes", level: 3, yearsOfExperience: 2 },
      { name: "Git", level: 5, yearsOfExperience: 7 },
      { name: "CI/CD (GitHub Actions)", level: 4, yearsOfExperience: 3 },
      { name: "Terraform", level: 3, yearsOfExperience: 2 },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Data",
    icon: "Cloud",
    skills: [
      { name: "AWS", level: 4, yearsOfExperience: 4 },
      { name: "PostgreSQL", level: 5, yearsOfExperience: 6 },
      { name: "Redis", level: 4, yearsOfExperience: 3 },
      { name: "MongoDB", level: 3, yearsOfExperience: 2 },
      { name: "OpenTelemetry", level: 3, yearsOfExperience: 1 },
    ],
  },
];
