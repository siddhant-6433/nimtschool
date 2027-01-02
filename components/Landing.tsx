import EnquiryForm from "@/components/EnquiryForm";
import { FaqSchema } from "@/components/Schema";
import { Clip, Faqs, Lit, Photo } from "@/components/ui";
import WhatsApp from "@/components/WhatsApp";
import type { Question } from "@/lib/questions";
import { SCHOOL } from "@/lib/school";
import { VISIT_HOURS } from "@/lib/visit";

type Shot = { name: string; alt: string; caption: string };

/** An advertising page: the form first, then the reasons, then the questions. */
export default function Landing(p: {
  kicker: string;
  title: string;
  text: string;
  points: string[];
  programme: string;
  source: string;
  formTitle: string;
  shots: [Shot, Shot, Shot];
  dayTitle: string;
  day: [string, string][];
  film: { name: string; poster: string; label: string; title: string; text: string };
  faqs: Question[];
  closing: string;
}) {
  return (
    <>
      <FaqSchema items={p.faqs} />
      <section className="bg-sky text-ink">
        <div className="wrap grid items-center gap-10 pb-14 pt-8 sm:pb-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="font-semibold text-brand-deep">{p.kicker}</p>
            <h1 className="mt-3 text-[2.6rem] font-bold leading-[1.08] tracking-tight sm:text-6xl">
              {p.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">{p.text}</p>
            <ul className="marks mt-6 grid gap-2.5 text-lg">
              {p.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div
            id="enquire"
            className="rounded-2xl bg-white p-6 text-body sm:p-8 [&_h2]:text-ink"
          >
            <h2 className="text-2xl font-bold !text-ink">{p.formTitle}</h2>
            <p className="mb-5 mt-1.5">
              The admissions office will call you. Visits are{" "}
              {VISIT_HOURS}.
            </p>
            <EnquiryForm
              kind="apply"
              programme={p.programme}
              source={p.source}
            />
          </div>
        </div>
      </section>

      <section>
        <div className="wrap grid gap-6 py-14 sm:py-20 lg:grid-cols-[3fr_2fr]">
          <Photo
            {...p.shots[0]}
            ratio="aspect-[4/3] lg:aspect-auto lg:h-[calc(100%-2.3rem)]"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <Photo {...p.shots[1]} ratio="aspect-[3/2]" />
            <Photo {...p.shots[2]} ratio="aspect-[3/2]" />
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="wrap py-14 sm:py-20">
          <h2 className="h2">
            <Lit>{p.dayTitle}</Lit>
          </h2>
          <ol className="mt-9 gap-x-14 sm:columns-2">
            {p.day.map(([t, d]) => (
              <li
                key={t}
                className="grid break-inside-avoid grid-cols-[7.5rem_1fr] border-t border-[#e8dcb8] py-3.5"
              >
                <span className="font-semibold text-brand-deep">{t}</span>
                <span className="text-ink">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="wrap grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="h2">{p.film.title}</h2>
            <p className="lede mt-4">{p.film.text}</p>
          </div>
          <Clip
            name={p.film.name}
            poster={p.film.poster}
            label={p.film.label}
            className={
              p.film.name.startsWith("parent")
                ? "mx-auto aspect-[4/5] max-w-sm"
                : "aspect-video"
            }
          />
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap py-14 sm:py-20">
          <h2 className="h2 mb-9">Questions parents ask</h2>
          <Faqs items={p.faqs} />
        </div>
      </section>

      <section className="on-blue bg-brand text-white">
        <div className="wrap py-14 sm:py-16">
          <h2 className="h2 max-w-2xl">{p.closing}</h2>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#enquire" className="btn btn-sun">
              Send an enquiry
            </a>
            <a
              href={SCHOOL.phoneHref}
              className="btn btn-line hover:bg-white hover:text-brand-deep"
            >
              Call {SCHOOL.phone}
            </a>
            <WhatsApp className="btn btn-line hover:bg-white hover:text-brand-deep">
              WhatsApp us
            </WhatsApp>
          </div>
        </div>
      </section>
    </>
  );
}
