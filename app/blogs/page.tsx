import type { Metadata } from "next";
import Link from "next/link";
import { Hero, Invite, Photo } from "@/components/ui";
import { GUIDES } from "@/lib/guides";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Articles for parents",
  description:
    "Plain advice for parents in English and Hindi: choosing a school, boarding or day school, CBSE or ICSE, preschool and NEET preparation.",
  alternates: { canonical: "/blogs" },
};

export default function Blogs() {
  return (
    <>
      <Hero
        title="Articles for parents"
        text="Plain advice on choosing a school and helping your child along, in English and Hindi."
        photo="library"
        alt="Reading tables in the school library"
      />
      <section className="bg-mist">
        <div className="wrap py-14 sm:py-16">
          <h2 className="h2">Guides to keep</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {GUIDES.map((g) => (
              <li key={g.slug} className="relative rounded-2xl bg-white p-7">
                <h3 className="text-xl font-bold leading-snug">
                  <Link
                    href={`/guides/${g.slug}`}
                    className="after:absolute after:inset-0 hover:underline"
                  >
                    {g.title}
                  </Link>
                </h3>
                <p className="mt-2 leading-relaxed">{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ul className="wrap grid gap-x-8 gap-y-12 py-14 sm:grid-cols-2 sm:py-20 lg:grid-cols-3">
        {POSTS.map((p) => (
          <li key={p.slug} lang={p.lang} className="group relative">
            <Photo name={p.photo} alt="" ratio="aspect-[16/10]" />
            <p className="mt-4 text-sm font-medium text-brand-deep">{p.category}</p>
            <h2 className="mt-1 text-xl font-bold leading-snug">
              <Link
                href={`/blogs/${p.slug}`}
                className="after:absolute after:inset-0 group-hover:underline"
              >
                {p.title}
              </Link>
            </h2>
            <p className="mt-2 leading-relaxed">{p.summary}</p>
          </li>
        ))}
      </ul>
      <Invite />
    </>
  );
}
