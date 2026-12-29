import type { Metadata } from "next";
import { EnquiryButton } from "@/components/Enquiry";
import EnquiryForm from "@/components/EnquiryForm";
import { Faqs, Hero, Section } from "@/components/ui";
import { ADMISSION_STEPS, DOCUMENTS, SCHOOL } from "@/lib/school";

export const metadata: Metadata = {
  title: `Admissions ${SCHOOL.session}`,
  description:
    "Admission to NIMT Beacon School, Ghaziabad, for 2027-28: four steps, the documents you need, the fee sheet and the enquiry form.",
  alternates: { canonical: "/admissions" },
};

export default function Admissions() {
  return (
    <>
      <Hero
        title={`Admissions are open for ${SCHOOL.session}`}
        text="Pre-Nursery to Class 12, for day school, day boarding and boarding. Start with an enquiry or come straight over for a visit."
        photo="reception"
        alt="The school reception, with sofas and coloured umbrellas on the ceiling"
      >
        <a href="#enquire" className="btn btn-sun">
          Send an enquiry
        </a>
        <EnquiryButton
          kind="fees"
          className="btn btn-line hover:bg-white hover:text-brand"
        >
          Get the fee sheet
        </EnquiryButton>
      </Hero>

      <Section title="Four steps to a seat">
        <ol className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {ADMISSION_STEPS.map((s, i) => (
            <li key={s.title}>
              <span
                aria-hidden
                className="grid size-12 place-items-center rounded-full bg-sun text-xl font-bold text-ink"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        tone="cream"
        title="Documents to bring"
        text="Bring originals to show and copies to leave with us. If something is missing, call the office before you come."
      >
        <ul className="marks grid max-w-4xl gap-x-12 gap-y-4 text-lg text-ink sm:grid-cols-2">
          {DOCUMENTS.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </Section>

      <section id="enquire">
        <div className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="h2">Send an enquiry</h2>
            <p className="lede mt-4">
              The admissions office will call you back about seats, fees and a
              time to visit.
            </p>
            <p className="mt-6 leading-loose">
              <a className="link" href={SCHOOL.phoneHref}>
                {SCHOOL.phone}
              </a>
              <br />
              <a className="link" href={SCHOOL.whatsapp}>
                WhatsApp us
              </a>
              <br />
              <a className="link" href={`mailto:${SCHOOL.email}`}>
                {SCHOOL.email}
              </a>
            </p>
          </div>
          <div className="rounded-2xl border border-line p-6 sm:p-9">
            <EnquiryForm source="admissions-apply" />
          </div>
        </div>
      </section>

      <Section tone="cream" title="Questions about admission">
        <Faqs
          items={[
            {
              q: "Is there an entrance test?",
              a: "It depends on the class. Younger children have a simple interaction. Older students may have a short assessment.",
            },
            {
              q: "What does the fee sheet include?",
              a: "It lists the registration and admission fees, the monthly school fee for each class, transport by distance, day boarding and boarding by room type. Uniform and books are separate.",
            },
            {
              q: "How often are fees paid?",
              a: "Every quarter, with due dates in April, July, October and January. There is a waiver if you pay for the full year at once.",
            },
            {
              q: "Do brothers and sisters get a concession?",
              a: "Yes, there are sibling waivers. The fee sheet explains them.",
            },
          ]}
        />
      </Section>
    </>
  );
}
