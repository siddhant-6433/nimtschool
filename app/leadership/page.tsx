import type { Metadata } from "next";
import Chairman from "@/components/Chairman";
import { Hero, Invite, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "The people who lead NIMT Beacon School, Ghaziabad, and how they work with parents.",
  alternates: { canonical: "/leadership" },
};

export default function Leadership() {
  return (
    <>
      <Hero
        path="/leadership"
        title="Leadership"
        text="The school is led by people you can meet. Ask for a time when you visit."
        photo="reception"
        alt="The school reception"
      />
      <Section>
        <Chairman full />
      </Section>
      <section className="bg-mist">
        <div className="wrap py-14 sm:py-16">
          <h2 className="h2">Mr Siddhant Singh</h2>
          <p className="mt-2 text-lg font-semibold text-brand-deep">Director</p>
        </div>
      </section>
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
