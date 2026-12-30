import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { parse } from "yaml";

const directory = path.join(process.cwd(), "content", "blogs");

export function slugs() {
  return readdirSync(directory)
    .filter(file => file.endsWith(".mdx"))
    .map(file => file.slice(0, -4));
}

function readPost(slug: string) {
  const file = readFileSync(path.join(directory, slug + ".mdx"), "utf8");
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(file);
  const { title, description, category, image, updated } = match ? parse(match[1]) ?? {} : {};
  if (!match || typeof title !== "string" || typeof description !== "string") {
    throw new Error(`Missing title or description in ${slug}.mdx`);
  }
  return {
    slug, title, description, updated: typeof updated === "string" ? updated : undefined,
    image: typeof image === "string" && /^\/(?!\/)/.test(image) ? image : "/unalone-hero.jpg",
    category: typeof category === "string" ? category : "Unalone",
    body: file.slice(match[0].length),
  };
}

export function listPosts() {
  return slugs().map(readPost);
}

export function getPost(slug: string) {
  if (!slugs().includes(slug)) notFound();
  return readPost(slug);
}
