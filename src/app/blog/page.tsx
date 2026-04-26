import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/data/config";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Blog",
  description: `Articles and thoughts on software engineering by ${siteConfig.name}.`,
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen pt-24 pb-20 px-6 bg-[var(--clr-bg)]">
      <div className="mx-auto max-w-3xl">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[var(--clr-muted)] hover:text-[var(--clr-accent)] transition-colors mb-10"
        >
          <ArrowLeft size={14} /> Back home
        </Link>

        {/* Heading */}
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--clr-accent)] font-mono mb-2">
            Writing
          </p>
          <h1
            className="text-4xl font-bold text-[var(--clr-text)]"
            style={{ fontFamily: "var(--font-display-var)" }}
          >
            Blog
          </h1>
          <p className="mt-3 text-[var(--clr-muted)]">
            {posts.length} article{posts.length !== 1 ? "s" : ""} on software engineering,
            architecture, and tooling.
          </p>
        </div>

        {/* Post list */}
        <div className="space-y-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block rounded-xl border border-[var(--clr-border)] bg-[var(--clr-surface)] p-6 hover:border-[var(--clr-accent)]/40 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center gap-3 text-xs text-[var(--clr-muted)] mb-3 font-mono">
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
                <span>·</span>
                <span>{Math.ceil(post.description.split(" ").length / 30)} min read</span>
              </div>

              <h2
                className="text-lg font-semibold text-[var(--clr-text)] group-hover:text-[var(--clr-accent)] transition-colors leading-snug mb-2"
                style={{ fontFamily: "var(--font-display-var)" }}
              >
                {post.title}
              </h2>
              <p className="text-sm text-[var(--clr-muted)] leading-relaxed mb-4">
                {post.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="default">
                    <Tag size={9} className="mr-1" />{tag}
                  </Badge>
                ))}
              </div>
            </Link>
          ))}

          {posts.length === 0 && (
            <p className="text-center text-[var(--clr-muted)] py-16">
              No posts yet — check back soon.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
