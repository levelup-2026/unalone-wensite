import { evaluate } from "@mdx-js/mdx";
import type { Root } from "hast";
import * as runtime from "react/jsx-runtime";
import Link from "next/link";
import { getPost, slugs } from "../posts";
import styles from "../blogs.module.css";

export function generateStaticParams() {
  return slugs().map(slug => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">) {
  const { title, description } = getPost((await params).slug);
  return { title: title + " | Unalone", description };
}

export default async function ArticlePage({ params }: PageProps<"/blogs/[slug]">) {
  const post = getPost((await params).slug);
  const headings: { id: string; label: string }[] = [];
  function indexSections() {
    return (tree: Root) => {
      for (const node of tree.children) {
        if (node.type !== "element" || node.tagName !== "h2") continue;
        const label = node.children.map(child => child.type === "text" ? child.value : "").join("").trim();
        if (!label) continue;
        const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "") || "section";
        node.properties.id = headings.some(item => item.id === id) ? id + "-" + headings.length : id;
        headings.push({ id: node.properties.id, label });
      }
    };
  }

  // Only evaluate trusted MDX committed to the repository.
  const { default: Content } = await evaluate(post.body, { ...runtime, rehypePlugins: [indexSections] });
  const words = post.body.replace(/<[^>]+>|\]\([^)]*\)/g, "").match(/\b[\w’-]+\b/g);
  const minutes = Math.max(1, Math.ceil((words?.length ?? 0) / 220));
  const links = headings.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>);

  return (
    <section className={styles.post}><div className={styles.article}>
      <Link href="/blogs">← All blogs</Link>
      <h1>{post.title}</h1>
      <div className={styles.meta}>
        <span>{minutes} min read</span>
        {post.updated && <time dateTime={post.updated}>Updated {new Date(post.updated).toLocaleDateString("en-GB", {
          day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
        })}</time>}
      </div>
      <div className={styles.layout}>
        {links.length > 0 && <nav className={styles.contents} aria-label="Article contents">
          <small>On this page</small>
          <div>{links}</div>
        </nav>}
        <article><Content /></article>
      </div>
    </div></section>
  );
}
