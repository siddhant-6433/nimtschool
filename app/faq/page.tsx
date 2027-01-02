import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { FaqSchema } from "@/components/Schema";
import { Faqs, Hero, Invite } from "@/components/ui";
import { QUESTIONS, TOPICS } from "@/lib/questions";

export const metadata: Metadata = {
  title: "Questions parents ask",
  description:
    "Admission, ages, learning, timings, the hostel, fees and the school bus at NIMT Beacon School, Ghaziabad, answered in plain words.",
  alternates: { canonical: "/faq" },
};

const anchor = (t: string) => t.toLowerCase().replace(/\s/g, "-");

export default function Faq() {
  return (
    <>
      <FaqSchema items={QUESTIONS} />
      <Hero
        path="/faq"
        title="Questions parents ask"
        text="Joining, learning, the school day, boarding, fees and the bus. If yours is not here, send it to us below."
        photo="lobby"
        alt="Sofas and light patterns on the wall in the school lobby"
      >
        <a href="#ask" className="btn btn-brand">
          Ask a question
        </a>
      </Hero>
      <div className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <nav aria-label="Topics" className="self-start lg:sticky lg:top-28">
          <ul className="flex flex-wrap gap-2 lg:grid">
            {TOPICS.map((t) => (
              <li key={t}>
                <a
                  href={`#${anchor(t)}`}
                  className="inline-flex min-h-11 items-center rounded-lg bg-sky px-4 font-semibold text-ink hover:bg-sun"
                >
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-14">
          {TOPICS.map((t) => (
            <section key={t} id={anchor(t)}>
              <h2 className="mb-5 text-2xl font-bold sm:text-3xl">{t}</h2>
              <Faqs items={QUESTIONS.filter((x) => x.topic === t)} />
            </section>
          ))}
        </div>
      </div>
      <section id="ask" className="bg-mist">
        <div className="wrap grid gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="h2">Ask us yours</h2>
            <p className="lede mt-4">
              Write it here and the school office will call you with the answer.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 sm:p-9">
            <EnquiryForm kind="question" source="question-form" />
          </div>
        </div>
      </section>
      <Invite />
    </>
  );
}
