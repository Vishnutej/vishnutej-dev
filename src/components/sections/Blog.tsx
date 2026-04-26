import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { getRecentPosts } from "@/lib/blog";

export function Blog() {
  const posts = getRecentPosts(3);

  return (
    <section id="blog" className="py-24 px-6 bg-[var(--clr-bg)]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Writing"
          title="From the blog"
          description="Articles and thoughts on software engineering, architecture, and tooling."
          className="mb-12"
        />

        {posts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col rounded-xl border border-[var(--clr-border)] bg-[var(--clr-surface)] p-5 hover:border-[var(--clr-accent)]/40 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-1.5 text-xs text-[var(--clr-muted)] font-mono mb-3">
                    <Calendar size={11} />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                  <h3
                    className="text-sm font-semibold text-[var(--clr-text)] group-hover:text-[var(--clr-accent)] transition-colors leading-snug mb-2 flex-1"
                    style={{ fontFamily: "var(--font-display-var)" }}
                  >
                    {post.title}
                  </h3>
                  <p className="text-xs text-[var(--clr-muted)] leading-relaxed line-clamp-2 mb-3">
                    {post.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="default">{tag}</Badge>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
            <div className="flex justify-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--clr-accent)] hover:underline"
              >
                View all posts <ArrowRight size={14} />
              </Link>
            </div>
          </>
        ) : (
          <div className="flex justify-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--clr-accent)] hover:underline"
            >
              View all posts <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
