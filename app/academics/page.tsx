import type { Metadata } from "next";
import { Hero, Invite, Photo, Section } from "@/components/ui";
import { SCHOOL, STAGES } from "@/lib/school";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "The CBSE curriculum at NIMT Beacon School, Ghaziabad, from early years to Class 12, with Science, Commerce and Humanities in Classes 11 and 12.",
  alternates: { canonical: "/academics" },
};

const STREAMS = [
  {
    name: "Science",
    text: "For students drawn to medicine, engineering, research or technology.",
    subjects: "Physics, Chemistry, Mathematics, Biology, Computer Science",
  },
  {
    name: "Commerce",
    text: "For students interested in business, finance and economics.",
    subjects:
      "Accountancy, Business Studies, Economics, Mathematics, Entrepreneurship",
  },
  {
    name: "Humanities",
    text: "For students who like law, civil services, media, psychology or design.",
    subjects:
      "History, Political Science, Geography, Psychology, Legal Studies, Economics",
  },
];

export default function Academics() {
  return (
    <>
      <Hero
        path="/academics"
        title="Academics"
        text={`We teach the CBSE curriculum and are affiliated up to Class 12 (affiliation number ${SCHOOL.affiliationNo}). Lessons move from play, to projects, to board exam practice as children grow.`}
        photo="classroom"
        alt="Students in uniform at their desks in a classroom, books open"
      />
      <Section title="Stage by stage">
        <ol className="divide-y divide-line border-y border-line">
          {STAGES.map((s) => (
            <li
              key={s.name}
              className="grid gap-1 py-7 md:grid-cols-[16rem_1fr] md:gap-8"
            >
              <div>
                <h3 className="text-2xl font-bold">{s.name}</h3>
                <p className="font-medium text-brand-deep">{s.classes}</p>
              </div>
              <p className="max-w-2xl text-lg leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section
        tone="cream"
        title="Classes 11 and 12"
        text="Students choose one of three streams. Subject combinations can change from year to year, so confirm yours with the school."
      >
        <div className="grid gap-px overflow-hidden rounded-2xl bg-[#e8dcb8] lg:grid-cols-3">
          {STREAMS.map((s) => (
            <div key={s.name} className="bg-white p-7 sm:p-9">
              <h3 className="text-2xl font-bold">{s.name}</h3>
              <p className="mt-3 leading-relaxed">{s.text}</p>
              <p className="mt-5 font-medium leading-relaxed text-ink">
                {s.subjects}
              </p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Where they practise">
        <div className="grid gap-8 md:grid-cols-3">
          <Photo
            name="chemistry-lab"
            alt="Glassware and reagent bottles in the chemistry laboratory"
            caption="Chemistry laboratory"
          />
          <Photo
            name="computer-lab"
            alt="Rows of computers in the computer laboratory"
            caption="Computer laboratory"
          />
          <Photo
            name="library"
            alt="Reading tables and book shelves in the library"
            caption="Library"
          />
        </div>
      </Section>
      <Invite />
    </>
  );
}
