import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryButton } from "@/components/Enquiry";
import { ArticleSchema, FaqSchema } from "@/components/Schema";
import { Faqs, Hero, Invite } from "@/components/ui";
import { GUIDES, type GuideBlock } from "@/lib/guides";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.text,
    alternates: { canonical: `/guides/${slug}` },
    openGraph: { type: "article", images: ["/share/guides.jpg"] },
  };
}

const anchor = (h: string) =>
  h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");

function Block({ block }: { block: GuideBlock }) {
  if (block.p) return <p className="mt-4">{block.p}</p>;
  if (block.list)
    return (
      <ul className="marks mt-5 grid gap-3">
        {block.list.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    );
  if (block.link)
    return (
      <p className="mt-5">
        <a
          className="link"
          href={block.link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {block.link.name}
        </a>
      </p>
    );
  if (!block.table) return null;
  const { head, rows } = block.table;
  // On a phone each row becomes a small card, so nothing scrolls sideways.
  return (
    <table className="mt-6 w-full border-collapse text-left text-base leading-snug">
      <thead className="hidden sm:table-header-group">
        <tr className="bg-brand text-white">
          {head.map((h) => (
            <th key={h} scope="col" className="p-4 font-semibold">
              {h || <span className="sr-only">Compare</span>}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...cells]) => (
          <tr
            key={name}
            className="block border-b border-line py-4 sm:table-row sm:py-0"
          >
            <th
              scope="row"
              className="block pb-2 text-lg font-bold text-ink sm:table-cell sm:p-4 sm:align-top sm:text-base"
            >
              {name}
            </th>
            {cells.map((c, i) => (
              <td
                key={head[i + 1]}
                className="grid grid-cols-[8rem_1fr] gap-3 py-1 sm:table-cell sm:p-4 sm:align-top"
              >
                <span className="font-semibold text-brand-deep sm:hidden">
                  {head[i + 1]}
                </span>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;

  return (
    <>
      <ArticleSchema
        title={g.title}
        text={g.text}
        path={path}
        photo={g.photo}
        date={g.checked}
      />
      <Hero path={path} title={g.title} text={g.text} photo={g.photo} alt={g.alt}>
        <EnquiryButton kind="visit" className="btn btn-brand">
          Visit our school
        </EnquiryButton>
      </Hero>
      <div className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <nav
          aria-label="In this guide"
          className="self-start rounded-2xl bg-sky p-6 lg:sticky lg:top-28 print:hidden"
        >
          <p className="font-semibold text-ink">In this guide</p>
          <ul className="mt-2 grid gap-1">
            {g.sections.map((s) => (
              <li key={s.h}>
                <a
                  className="inline-block py-1 underline underline-offset-4 hover:text-brand-deep"
                  href={`#${anchor(s.h)}`}
                >
                  {s.h}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-3xl text-lg leading-[1.75]">
          {g.sections.map((s) => (
            <section key={s.h} id={anchor(s.h)} className="mb-12">
              <h2 className="text-2xl font-bold leading-snug sm:text-3xl">
                {s.h}
              </h2>
              {s.b.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </section>
          ))}
          {g.faqs.length > 0 && (
            <section>
              <FaqSchema items={g.faqs} />
              <h2 className="mb-5 text-2xl font-bold sm:text-3xl">
                Two more questions
              </h2>
              <Faqs items={g.faqs} />
            </section>
          )}
        </div>
      </div>
      <aside className="bg-cream print:hidden">
        <div className="wrap py-12">
          <h2 className="text-2xl font-bold">Other guides</h2>
          <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
            {GUIDES.filter((x) => x.slug !== slug).map((x) => (
              <li key={x.slug}>
                <Link className="link" href={`/guides/${x.slug}`}>
                  {x.title}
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
