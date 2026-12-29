import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/posts";
import { SITE_URL } from "@/lib/school";

const PAGES = [
  "",
  "/admissions",
  "/day-school",
  "/day-boarding",
  "/full-boarding",
  "/academics",
  "/campus",
  "/laboratories",
  "/library",
  "/sports",
  "/gallery",
  "/our-story",
  "/leadership",
  "/vision-mission",
  "/achievements",
  "/contact",
  "/mandatory-public-disclosure",
  "/blogs",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...POSTS.map((p) => `/blogs/${p.slug}`)].map((path) => ({
    url: SITE_URL + path,
  }));
}
