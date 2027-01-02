import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryButton } from "@/components/Enquiry";
import { DAY_BOARDING_END } from "@/lib/day";
import { Faqs, Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Day boarding",
  description:
    "Day boarding in Ghaziabad: lunch after school, supervised homework and games, then home in the evening. CBSE, Pre-Nursery to Class 12.",
  alternates: { canonical: "/day-boarding" },
};

const AFTERNOON = [
  {
    t: "Lunch at school",
    d: "Lunch after lessons is part of day boarding, so there is no tiffin to plan for the afternoon.",
  },
  {
    t: "Homework, with help nearby",
    d: "Children finish the day’s work in supervised study, while the lesson is still fresh.",
  },
  {
    t: "Time to play",
    d: "Games and activities follow, before your child goes home for the evening.",
  },
];

export default function DayBoarding() {
  return (
    <>
      <Hero
        path="/day-boarding"
        title="Day boarding"
        text={`Your child stays on until ${DAY_BOARDING_END} for lunch, supervised study and games, and comes home with the evening free. It suits families where both parents work.`}
        photo="track"
        alt="Marked running lanes beside the school building, lined with flower pots"
      >
        <EnquiryButton
          kind="apply"
          programme="Day boarding"
          className="btn btn-brand"
        >
          Apply for day boarding
        </EnquiryButton>
        <EnquiryButton
          kind="visit"
          className="btn btn-line hover:bg-white hover:text-brand-deep"
        >
          Book a visit
        </EnquiryButton>
      </Hero>

      <section>
        <div className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2">After the last lesson</h2>
            <ol className="mt-8 border-l-2 border-brand">
              {AFTERNOON.map((a) => (
                <li key={a.t} className="relative pb-9 pl-8 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute -left-[9px] top-2 size-4 rounded-full border-4 border-white bg-brand"
                  />
                  <h3 className="text-xl font-bold">{a.t}</h3>
                  <p className="mt-1.5 max-w-md leading-relaxed">{a.d}</p>
                </li>
              ))}
            </ol>
          </div>
          <Photo
            name="big-lawn"
            alt="The large school lawn in the afternoon sun"
            ratio="aspect-[4/3]"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </section>

      <Section tone="cream" title="Good to know">
        <Faqs
          items={[
            {
              q: "Until what time can my child stay?",
              a: `Until ${DAY_BOARDING_END}. The admissions office can tell you how collection works and whether a bus is available at that time.`,
            },
            {
              q: "Is day boarding a separate fee?",
              a: "Yes. It is a monthly fee on top of the school fee and it includes lunch after school. The fee sheet has the amount.",
            },
            {
              q: "How is it different from boarding?",
              a: "Day boarders sleep at home. Boarders live in the school’s hostel.",
            },
          ]}
        />
        <p className="mt-8">
          Thinking of a hostel? See{" "}
          <Link className="link" href="/full-boarding">
            boarding
          </Link>
          .
        </p>
      </Section>
      <Invite programme="Day boarding" />
    </>
  );
}
