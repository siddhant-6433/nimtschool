import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleSchema } from "@/components/Schema";
import { Invite } from "@/components/ui";
import { POSTS, type Block } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: { type: "article", images: [`/photos/${post.photo}.webp`] },
  };
}

/** Turns the <strong> in our own article text into elements. */
function Text({ children }: { children: string }) {
  return children
    .split(/<strong>(.*?)<\/strong>/)
    .map((t, i) => (i % 2 ? <strong key={i} className="text-ink">{t}</strong> : t));
}

function Body({ block }: { block: Block }) {
  if (block[0] === "ul")
    return (
      <ul className="marks my-5 grid gap-3">
        {block[1].map((t) => (
          <li key={t}>
            <Text>{t}</Text>
          </li>
        ))}
      </ul>
    );
  if (block[0] === "h")
    return <h3 className="mt-7 text-xl font-bold">{block[1]}</h3>;
  return (
    <p className="mt-4">
      <Text>{block[1]}</Text>
    </p>
  );
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  const hi = post.lang === "hi";
  const heads = post.sections.filter((s) => s.h);
  const more = POSTS.filter((p) => p.slug !== slug)
    .sort((a, b) => Number(b.lang === post.lang) - Number(a.lang === post.lang))
    .slice(0, 3);

  const date = new Date(`${post.date} UTC`).toISOString().slice(0, 10);
  return (
    <>
      <ArticleSchema
        title={post.title}
        text={post.summary}
        path={`/blogs/${post.slug}`}
        photo={post.photo}
        date={date}
        lang={post.lang}
      />
      <article lang={post.lang} className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <p>
          <Link className="link" href="/blogs">
            {hi ? "सभी लेख" : "All articles"}
          </Link>
        </p>
        <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl sm:leading-[1.15]">
          {post.title}
        </h1>
        <p className="mt-4">
          <time dateTime={date}>
            {post.date}
          </time>
        </p>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl">
          <Image
            src={`/photos/${post.photo}.webp`}
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 48rem, 100vw"
            className="object-cover"
          />
        </div>
        <nav className="mt-8 rounded-xl bg-cream p-6" aria-label={hi ? "इस लेख में" : "In this article"}>
          <p className="font-semibold text-ink">
            {hi ? "इस लेख में" : "In this article"}
          </p>
          <ul className="mt-2 grid gap-1">
            {heads.map((s) => (
              <li key={s.id}>
                <a
                  className="inline-block py-1 underline underline-offset-4 hover:text-brand-deep"
                  href={`#${s.id}`}
                >
                  {s.h}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-lg leading-[1.8]">
          {post.sections.map((s, i) => (
            <section key={s.id || i} id={s.id || undefined}>
              {s.h && (
                <h2 className="mt-12 text-2xl font-bold leading-snug sm:text-3xl">
                  {s.h}
                </h2>
              )}
              {s.b.map((b, j) => (
                <Body key={j} block={b} />
              ))}
            </section>
          ))}
        </div>
      </article>
      <aside className="border-t border-line">
        <div className="wrap py-12">
          <h2 className="text-2xl font-bold">Read next</h2>
          <ul className="mt-5 grid gap-6 md:grid-cols-3">
            {more.map((p) => (
              <li key={p.slug} lang={p.lang}>
                <Link className="link" href={`/blogs/${p.slug}`}>
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <Invite />
    </>
  );
}
