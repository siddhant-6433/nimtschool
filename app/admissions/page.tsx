import type { Metadata } from "next";
import ClassFinder from "@/components/ClassFinder";
import { EnquiryButton } from "@/components/Enquiry";
import EnquiryForm from "@/components/EnquiryForm";
import { FaqSchema } from "@/components/Schema";
import { Faqs, Hero, Lit, Points, Section } from "@/components/ui";
import { AGE_DATE, AGES } from "@/lib/ages";
import { QUESTIONS } from "@/lib/questions";
import { ADMISSION_STEPS, classLabel, DOCUMENTS, SCHOOL } from "@/lib/school";

export const metadata: Metadata = {
  title: `Admissions ${SCHOOL.session}`,
  description:
    "Admission to NIMT Beacon School, a CBSE school in Ghaziabad, for 2027-28: the steps, the age for each class, the papers to bring and what the fees cover.",
  alternates: { canonical: "/admissions" },
};

const FEES = [
  {
    title: "When you join",
    text: "Registration and admission fees, paid once. Boarders also pay a security deposit, which comes back to you when they leave.",
  },
  {
    title: "The school fee",
    text: "One monthly amount for your child’s class, paid by the quarter. Pay for the whole year at once and there is a waiver.",
  },
  {
    title: "Transport",
    text: "A monthly fee in three bands: up to 5 km, 5 to 10 km, and more than 10 km from the school.",
  },
  {
    title: "Day boarding",
    text: "A monthly fee on top of the school fee. Lunch after school is part of it.",
  },
  {
    title: "Boarding",
    text: "Set by the room you choose, air-conditioned or non-AC. There are waivers for brothers and sisters and for single parents.",
  },
  {
    title: "Paid separately",
    text: "Uniform, books, trips, outside examinations and optional paid programmes. In Classes 9 to 12, CBSE’s own registration and exam fees too.",
  },
];

const DUE = ["10 April", "10 July", "10 October", "10 January"];
const FAQS = QUESTIONS.filter(
  (x) => x.topic === "Joining" || x.topic === "Fees and transport",
);

export default function Admissions() {
  return (
    <>
      <Hero
        path="/admissions"
        title={`Admissions are open for ${SCHOOL.session}`}
        text="Pre-Nursery to Class 12, for day school, day boarding and boarding. Start with an enquiry or come straight over for a visit."
        photo="reception"
        alt="The school reception, with sofas and coloured umbrellas on the ceiling"
      >
        <EnquiryButton kind="visit" className="btn btn-brand">
          Book a visit
        </EnquiryButton>
        <EnquiryButton
          kind="fees"
          className="btn btn-line hover:bg-white hover:text-brand-deep"
        >
          Get the fee sheet
        </EnquiryButton>
      </Hero>

      <Section title={<>Four steps <Lit>to a seat</Lit></>}>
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
        <p className="mt-10 max-w-2xl text-lg">
          Ready now? You can also{" "}
          <a
            className="link"
            href={SCHOOL.apply}
            target="_blank"
            rel="noopener noreferrer"
          >
            fill in the application online
          </a>
          .
        </p>
      </Section>

      <Section
        id="class"
        tone="cream"
        title={
          <>
            Which <Lit>class?</Lit>
          </>
        }
        text={`By age on ${AGE_DATE}. If your child is close to the line, we settle the class with you when we meet.`}
      >
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
          <ClassFinder />
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ink/20 text-ink">
                <th scope="col" className="py-2">
                  Class
                </th>
                <th scope="col" className="py-2">
                  Usual age
                </th>
              </tr>
            </thead>
            <tbody>
              {AGES.map(([name, age]) => (
                <tr key={name} className="border-b border-[#e8dcb8]">
                  <th scope="row" className="py-2 font-medium text-ink">
                    {classLabel(name)}
                  </th>
                  <td className="py-2">{age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        title={
          <>
            Papers <Lit>to bring</Lit>
          </>
        }
        text="You need these to confirm a seat, not to visit. Bring originals to show and copies to leave with us."
      >
        <ul className="marks grid max-w-4xl gap-x-12 gap-y-4 text-lg text-ink sm:grid-cols-2">
          {DOCUMENTS.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </Section>

      <Section
        id="fees"
        tone="sky"
        title={
          <>
            What the fees <Lit>cover</Lit>
          </>
        }
      >
        <Points items={FEES} />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold">Quarters fall due on</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {DUE.map((d) => (
                <li
                  key={d}
                  className="rounded-lg bg-white px-3 py-1.5 font-semibold text-ink"
                >
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <EnquiryButton kind="fees" className="btn btn-brand">
            Get the fee sheet
          </EnquiryButton>
        </div>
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

      <Section
        tone="cream"
        title="Questions about admission"
        more={{ href: "/faq", name: "All the questions" }}
      >
        <FaqSchema items={FAQS} />
        <Faqs items={FAQS} />
      </Section>
    </>
  );
}
