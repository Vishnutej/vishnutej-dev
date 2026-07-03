import type { SiteConfig } from "@/lib/types";

export const siteConfig: SiteConfig = {
  name: "Vishnu Tej",
  title: "Senior Software Developer",
  tagline: "Building scalable systems and elegant user experiences.",
  siteUrl: "https://vishnutej.dev",
  email: "my.vishnutej@gmail.com",
  location: "India",
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/vishnutej",
    linkedin: "https://linkedin.com/in/vishnutej",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Timeline", href: "#timeline" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Certificates", href: "/certificates" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
};
