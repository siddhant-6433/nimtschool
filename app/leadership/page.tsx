import type { Metadata } from "next";
import { Hero, Invite, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "The people who lead NIMT Beacon School, Ghaziabad, and how they work with parents.",
  alternates: { canonical: "/leadership" },
};

const PEOPLE = [
  { name: "Dr K.P. Singh", role: "Chairman, NIMT" },
  { name: "Mr Siddhant Singh", role: "Director" },
];

export default function Leadership() {
  return (
    <>
      <Hero
        title="Leadership"
        text="The school is led by people you can meet. Ask for a time when you visit."
        photo="reception"
        alt="The school reception"
      />
      <Section title="Who leads the school">
        <ul className="grid max-w-3xl gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
          {PEOPLE.map((p) => (
            <li key={p.name} className="bg-cream p-8">
              <p className="text-2xl font-bold text-ink">{p.name}</p>
              <p className="mt-1 text-lg">{p.role}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="cream" title="How we work with you">
        <ul className="marks grid max-w-2xl gap-5 text-lg leading-relaxed">
          <li>We listen to parents and students, and we want to hear early when something is wrong.</li>
          <li>We encourage children rather than pressure them.</li>
          <li>We plan the day around how children develop, not only around the timetable.</li>
        </ul>
      </Section>
      <Invite title="Meet us in person" />
    </>
  );
}
