import type { CertificateGroup } from "@/lib/types";

export const certificateGroups: CertificateGroup[] = [
  {
    topic: "Cloud & Infrastructure",
    certificates: [
      {
        id: "aws-saa",
        title: "AWS Certified Solutions Architect — Associate",
        issuer: "Amazon Web Services",
        date: "2021-03",
        description:
          "Validates the ability to design and deploy scalable, highly available, and fault-tolerant systems on AWS. Covers EC2, S3, RDS, VPC, IAM, CloudFormation, and core architectural best practices.",
        skills: ["AWS", "Cloud Architecture", "IAM", "VPC", "CloudFormation"],
        credentialUrl: "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
        credentialId: "AWS-SAA-XXXXXX",
      },
      {
        id: "docker-kubernetes",
        title: "Docker & Kubernetes: The Complete Guide",
        issuer: "Udemy",
        date: "2020-06",
        description:
          "Comprehensive course covering Docker fundamentals, image building, Docker Compose, Kubernetes deployments, services, ingress controllers, and CI/CD integration with GitHub Actions.",
        skills: ["Docker", "Kubernetes", "CI/CD", "YAML", "Container Orchestration"],
        credentialUrl: "https://udemy.com",
      },
    ],
  },
  {
    topic: "Backend Development",
    certificates: [
      {
        id: "nodejs-advanced",
        title: "Node.js: Advanced Concepts",
        issuer: "Udemy",
        date: "2019-09",
        description:
          "Deep dive into Node.js internals including the event loop, libuv, clustering, worker threads, streams, and performance optimisation. Also covers advanced caching strategies with Redis.",
        skills: ["Node.js", "Redis", "Clustering", "Streams", "Performance"],
        credentialUrl: "https://udemy.com",
      },
      {
        id: "microservices-nodejs",
        title: "Microservices with Node.js and React",
        issuer: "Udemy",
        date: "2021-08",
        description:
          "Hands-on course building a production-grade microservices application. Covers event-driven architecture with NATS Streaming, CQRS, saga pattern, and deployment on Kubernetes.",
        skills: ["Microservices", "NATS", "CQRS", "TypeScript", "Kubernetes"],
        credentialUrl: "https://udemy.com",
      },
      {
        id: "postgresql-advanced",
        title: "SQL and PostgreSQL: The Complete Developer's Guide",
        issuer: "Udemy",
        date: "2020-11",
        description:
          "Covers advanced PostgreSQL features including window functions, CTEs, indexing strategies, query optimisation with EXPLAIN ANALYZE, and database design patterns.",
        skills: ["PostgreSQL", "SQL", "Query Optimisation", "Indexing", "Database Design"],
        credentialUrl: "https://udemy.com",
      },
    ],
  },
  {
    topic: "Frontend & Web",
    certificates: [
      {
        id: "react-complete",
        title: "React — The Complete Guide",
        issuer: "Udemy",
        date: "2018-04",
        description:
          "Full coverage of the React ecosystem: hooks, context, Redux Toolkit, React Router, performance patterns, testing with React Testing Library, and Next.js fundamentals.",
        skills: ["React", "Redux", "React Router", "Next.js", "Testing Library"],
        credentialUrl: "https://udemy.com",
      },
      {
        id: "typescript-complete",
        title: "Understanding TypeScript",
        issuer: "Udemy",
        date: "2019-02",
        description:
          "Thorough TypeScript course covering the type system, generics, decorators, declaration files, integration with React and Node.js, and advanced patterns for large-scale applications.",
        skills: ["TypeScript", "Generics", "Decorators", "React", "Node.js"],
        credentialUrl: "https://udemy.com",
      },
    ],
  },
  {
    topic: "System Design & Architecture",
    certificates: [
      {
        id: "system-design",
        title: "Grokking the System Design Interview",
        issuer: "Educative",
        date: "2022-01",
        description:
          "Structured approach to designing large-scale distributed systems. Covers URL shorteners, social feeds, ride-sharing systems, video streaming platforms, and key design concepts like consistent hashing, CAP theorem, and data sharding.",
        skills: ["System Design", "Distributed Systems", "CAP Theorem", "Sharding", "Caching"],
        credentialUrl: "https://educative.io",
      },
      {
        id: "software-architecture",
        title: "Software Architecture & Design of Modern Large Scale Systems",
        issuer: "Udemy",
        date: "2022-09",
        description:
          "Covers architectural patterns (microservices, event-driven, CQRS, hexagonal), API design principles, and how to make trade-off decisions in real-world engineering contexts.",
        skills: ["Software Architecture", "CQRS", "Event-Driven", "API Design", "Trade-offs"],
        credentialUrl: "https://udemy.com",
      },
    ],
  },
  {
    topic: "DevOps & Observability",
    certificates: [
      {
        id: "github-actions",
        title: "GitHub Actions — The Complete Guide",
        issuer: "Udemy",
        date: "2023-03",
        description:
          "Covers building CI/CD pipelines with GitHub Actions: triggers, workflows, jobs, matrix builds, reusable workflows, secrets management, and deployment to cloud providers.",
        skills: ["GitHub Actions", "CI/CD", "YAML", "Secrets Management", "Deployment"],
        credentialUrl: "https://udemy.com",
      },
      {
        id: "opentelemetry",
        title: "Observability in Cloud Native Apps with OpenTelemetry",
        issuer: "Linux Foundation",
        date: "2023-11",
        description:
          "Covers the three pillars of observability — traces, metrics, and logs — using OpenTelemetry SDKs. Includes instrumentation strategies, the OpenTelemetry Collector, and integration with Grafana, Jaeger, and Prometheus.",
        skills: ["OpenTelemetry", "Distributed Tracing", "Prometheus", "Grafana", "Observability"],
        credentialUrl: "https://training.linuxfoundation.org",
      },
    ],
  },
];
