import type { Metadata } from "next";
import { Hero, Invite, Photo, Section } from "@/components/ui";
import { SCHOOL } from "@/lib/school";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "How NIMT Beacon School, Ghaziabad, grew from its first classes in 2010 to a CBSE school up to Class 12.",
  alternates: { canonical: "/our-story" },
};

// Dates from the CBSE affiliation letters and the school's CBSE record.
const DATES = [
  {
    y: "2010",
    t: "The school opens",
    d: "The first classes begin in October 2010, in Avantika, Ghaziabad.",
  },
  {
    y: "2011",
    t: "CBSE affiliation",
    d: "The Central Board of Secondary Education affiliates the school from April 2011.",
  },
  {
    y: "2023",
    t: "Up to Class 12",
    d: `CBSE raises the school to senior secondary level, for ${SCHOOL.affiliationPeriod}.`,
  },
  {
    y: "2027",
    t: "Your child’s turn",
    d: `Admissions are open for ${SCHOOL.session}, from Pre-Nursery to Class 12.`,
  },
];

export default function OurStory() {
  return (
    <>
      <Hero
        path="/our-story"
        title="Our story"
        text={`We are part of the NIMT family of institutions. Our motto is “${SCHOOL.motto}”, and we hold on to it from the first day of Pre-Nursery.`}
        photo="front-lawn"
        alt="Large trees shading the school’s front lawn"
      />
      <Section title="How we grew">
        <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {DATES.map((x) => (
            <li key={x.y} className="border-t-4 border-brand pt-5">
              <p className="text-4xl font-bold tabular-nums text-brand-deep">
                {x.y}
              </p>
              <h3 className="mt-2 text-xl font-bold">{x.t}</h3>
              <p className="mt-2 leading-relaxed">{x.d}</p>
            </li>
          ))}
        </ol>
      </Section>
      <section className="bg-cream">
        <div className="wrap grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
          <Photo
            name="craft-table"
            alt="Teachers and primary students standing around a table of crafts"
            ratio="aspect-[5/3]"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div>
            <h2 className="h2">What we care about</h2>
            <p className="lede mt-4">
              Children learn best when they feel safe and are free to ask. Our
              teachers act as guides: they encourage “why” and “how”, and give
              each child time to find an answer.
            </p>
          </div>
        </div>
      </section>
      <Invite />
    </>
  );
}
