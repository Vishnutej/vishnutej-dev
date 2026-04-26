import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllPosts } from "@/lib/blog";
import { Badge } from "@/components/ui/Badge";

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getAllPosts().find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) notFound();

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const title = String(data["title"] ?? slug);
  const date = String(data["date"] ?? "");
  const description = String(data["description"] ?? "");
  const tags: string[] = Array.isArray(data["tags"]) ? (data["tags"] as string[]) : [];

  return (
    <main className="min-h-screen pt-24 pb-20 px-6 bg-[var(--clr-bg)]">
      <div className="mx-auto max-w-3xl">
        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-[var(--clr-muted)] hover:text-[var(--clr-accent)] transition-colors mb-10"
        >
          <ArrowLeft size={14} /> All posts
        </Link>

        {/* Header */}
        <header className="mb-12">
          {date && (
            <div className="flex items-center gap-3 text-xs text-[var(--clr-muted)] font-mono mb-4">
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {new Date(date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          )}
          <h1
            className="text-3xl font-bold text-[var(--clr-text)] sm:text-4xl leading-tight mb-4"
            style={{ fontFamily: "var(--font-display-var)" }}
          >
            {title}
          </h1>
          {description && (
            <p className="text-base text-[var(--clr-muted)] leading-relaxed mb-5">
              {description}
            </p>
          )}
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <Badge key={tag} variant="accent">{tag}</Badge>
            ))}
          </div>
        </header>

        <hr className="border-[var(--clr-border)] mb-10" />

        {/* MDX content */}
        <article className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:text-[var(--clr-text)] prose-p:text-[var(--clr-muted)] prose-p:leading-relaxed prose-a:text-[var(--clr-accent)] prose-code:text-[var(--clr-accent)] prose-code:bg-[var(--clr-surface-up)] prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-[var(--clr-surface)] prose-pre:border prose-pre:border-[var(--clr-border)]">
          <MDXRemote
            source={content}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </article>
      </div>
    </main>
  );
}
