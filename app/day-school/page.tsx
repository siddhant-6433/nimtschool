import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryButton } from "@/components/Enquiry";
import { DAY_BOARDING_END, LESSONS_END, START } from "@/lib/day";
import { Faqs, Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Day school",
  description:
    "CBSE day school in Avantika, Ghaziabad, from Pre-Nursery to Class 12, with laboratories, a library, a playground and school transport.",
  alternates: { canonical: "/day-school" },
  openGraph: { images: ["/share/day-school.jpg"] },
};

export default function DaySchool() {
  return (
    <>
      <Hero
        path="/day-school"
        title="Day school"
        text="A full school day of lessons, laboratories, books and play, from Pre-Nursery to Class 12. Your child is home in the afternoon."
        photo="gate"
        alt="The school’s yellow entrance gate with the brick building behind"
      >
        <EnquiryButton kind="apply" programme="Day school" className="btn btn-brand">
          Apply for day school
        </EnquiryButton>
        <EnquiryButton
          kind="visit"
          className="btn btn-line hover:bg-white hover:text-brand-deep"
        >
          Book a visit
        </EnquiryButton>
      </Hero>

      <Section title="What the day holds">
        <div className="grid gap-8 md:grid-cols-3">
          <Photo
            name="craft-table"
            alt="Primary students with their teachers around a table of handmade crafts"
            caption="Children make things as well as read about them. Here, a table of crafts by primary students."
          />
          <Photo
            name="biology-lab"
            alt="Benches, sinks and models in the biology laboratory"
            caption="Physics, chemistry, biology, mathematics and computers each have a laboratory."
          />
          <Photo
            name="front-lawn"
            alt="A wide lawn with large trees beside the school building"
            caption="Lawns, slides and a marked running track are just outside the classrooms."
          />
        </div>
      </Section>

      <Section tone="cream" title="Good to know">
        <Faqs
          items={[
            {
              q: "What are the school timings?",
              a: `The school day runs from ${START} to ${LESSONS_END}. If you need longer, day boarding runs until ${DAY_BOARDING_END}.`,
            },
            {
              q: "Can my child come by school bus?",
              a: "Yes, if a route passes your home. The transport fee depends on distance: up to 5 km, 5 to 10 km, or more than 10 km.",
            },
            {
              q: "What if we need care after school hours?",
              a: "Choose day boarding. Your child has lunch at school, finishes homework with a teacher nearby and has time to play before going home.",
            },
          ]}
        />
        <p className="mt-8">
          Need longer hours? See{" "}
          <Link className="link" href="/day-boarding">
            day boarding
          </Link>
          .
        </p>
      </Section>
      <Invite programme="Day school" />
    </>
  );
}
