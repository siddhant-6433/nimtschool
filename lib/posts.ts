import data from "@/lib/posts.json";

/** ["p", text] | ["h", text] | ["ul", items]. Text may hold <strong>. */
export type Block = ["p" | "h", string] | ["ul", string[]];

export interface Post {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  lang: string;
  photo: string;
  sections: { id: string; h: string; b: Block[] }[];
}

export const POSTS = (data as unknown as Post[]).sort(
  (a, b) => Date.parse(b.date) - Date.parse(a.date),
);
