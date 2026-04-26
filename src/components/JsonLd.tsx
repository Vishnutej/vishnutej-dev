import { siteConfig } from "@/data/config";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.title,
    email: siteConfig.email,
    url: siteConfig.siteUrl,
    sameAs: [
      siteConfig.social.github,
      siteConfig.social.linkedin,
      ...(siteConfig.social.twitter ? [siteConfig.social.twitter] : []),
    ],
    knowsAbout: [
      "Software Development",
      "TypeScript",
      "Node.js",
      "React",
      "Distributed Systems",
      "Cloud Architecture",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
