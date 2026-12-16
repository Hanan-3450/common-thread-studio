import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";

export type CaseStudyCategory =
  | "UI/UX Design"
  | "Frontend Development"
  | "Backend Development"
  | "Mobile App Development"
  | "Game Development";

export interface CaseStudyMeta {
  slug: string;
  title: string;
  client: string;
  category: CaseStudyCategory;
  year: string;
  timeline: string;
  impact: string;
  summary: string;
  stack: string[];
}

export interface CaseStudy extends CaseStudyMeta {
  content: string;
}

const WORK_DIR = path.join(process.cwd(), "content", "work");

export async function getAllCaseStudies(): Promise<CaseStudyMeta[]> {
  "use cache";
  cacheLife("max");

  const files = await fs.readdir(WORK_DIR);
  const mdxFiles = files.filter((file) => file.endsWith(".mdx"));

  const items = await Promise.all(
    mdxFiles.map(async (filename) => {
      const slug = filename.replace(/\.mdx$/, "");
      const filePath = path.join(WORK_DIR, filename);
      const raw = await fs.readFile(filePath, "utf8");
      const { data } = matter(raw);

      return {
        slug,
        title: String(data.title ?? slug),
        client: String(data.client ?? ""),
        category: data.category as CaseStudyCategory,
        year: String(data.year ?? "2026"),
        timeline: String(data.timeline ?? ""),
        impact: String(data.impact ?? ""),
        summary: String(data.summary ?? ""),
        stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
      };
    })
  );

  return items.sort((a, b) => Number(b.year) - Number(a.year));
}

export async function getCaseStudyBySlug(
  slug: string
): Promise<CaseStudy | null> {
  "use cache";
  cacheLife("max");

  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  const filePath = path.join(WORK_DIR, `${safeSlug}.mdx`);

  try {
    const raw = await fs.readFile(filePath, "utf8");
    const { data, content } = matter(raw);

    return {
      slug: safeSlug,
      title: String(data.title ?? safeSlug),
      client: String(data.client ?? ""),
      category: data.category as CaseStudyCategory,
      year: String(data.year ?? "2026"),
      timeline: String(data.timeline ?? ""),
      impact: String(data.impact ?? ""),
      summary: String(data.summary ?? ""),
      stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
      content,
    };
  } catch {
    return null;
  }
}