import type { Metadata } from "next";
import { EnquiryButton } from "@/components/Enquiry";
import { Clip, Faqs, Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Boarding school in Ghaziabad",
  description:
    "Boarding at NIMT Beacon School, Ghaziabad: a CBSE school with a hostel, daily meals, supervised study and sport. See a boarder’s day hour by hour.",
  alternates: { canonical: "/full-boarding" },
};

const DAY = [
  ["6:00 AM", "Wake up"],
  ["6:30 AM", "Morning exercise"],
  ["7:00 AM", "Bath and get ready"],
  ["7:45 AM", "Breakfast"],
  ["8:10 AM", "Leave for school"],
  ["8:30 AM", "School"],
  ["2:00 PM", "Lunch"],
  ["2:30 PM", "Supervised study"],
  ["4:30 PM", "Games and sport"],
  ["5:45 PM", "Evening snack"],
  ["6:00 PM", "Evening study"],
  ["7:30 PM", "Dinner"],
  ["8:00 PM", "Reading and self study"],
  ["9:00 PM", "Wind down, lights off by 10"],
];

export default function Boarding() {
  return (
    <>
      <Hero
        title="Boarding"
        text="A bed of their own, friends down the corridor and a routine that holds the day together. Boarders study at the same CBSE school as our day students."
        photo="hostel-morning"
        alt="Boarders sitting cross legged on the grass for morning exercise"
      >
        <EnquiryButton kind="apply" programme="Boarding" className="btn btn-sun">
          Apply for boarding
        </EnquiryButton>
        <EnquiryButton
          kind="visit"
          className="btn btn-line hover:bg-white hover:text-brand"
        >
          Visit the hostel
        </EnquiryButton>
      </Hero>

      <section>
        <div className="wrap grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="h2">Let the boarders show you</h2>
            <p className="lede mt-4">
              Follow them through a morning, from waking up to catching the bus
              to class. The film is just over a minute long.
            </p>
          </div>
          <Clip
            name="hostel-day"
            poster="/photos/hostel-friends.webp"
            label="Boarders show their morning in the hostel"
            className="aspect-video"
          />
        </div>
      </section>

      <Section tone="cream" title="A boarder’s day">
        <ol className="gap-x-14 sm:columns-2">
          {DAY.map(([t, d]) => (
            <li
              key={t}
              className="grid break-inside-avoid grid-cols-[6.5rem_1fr] border-t border-[#e4d8c4] py-3"
            >
              <time className="font-semibold tabular-nums text-brand">{t}</time>
              <span className="text-ink">{d}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="In the hostel">
        <div className="grid gap-8 md:grid-cols-3">
          <Photo
            name="hostel-room"
            alt="A boarder folding clothes on her bed in a hostel room"
            caption="Rooms come with a bed and a side cupboard. Choose AC or non-AC."
          />
          <Photo
            name="hostel-meal"
            alt="Boarders in uniform eating breakfast together"
            caption="Boarders eat breakfast, lunch, an evening snack and dinner together."
          />
          <Photo
            name="school-bus"
            alt="Students in uniform climbing into the yellow school bus"
            caption="After breakfast the bus takes boarders to class."
          />
        </div>
      </Section>

      <Section tone="cream" title="Before you decide">
        <Faqs
          items={[
            {
              q: "Can we see the hostel first?",
              a: "Please do. Book a visit, see a room and the dining area, and meet the people who look after the children.",
            },
            {
              q: "What does boarding cost?",
              a: "The fee depends on the room you choose and is charged with the school fee for your child’s class. The fee sheet lists every amount.",
            },
            {
              q: "Which classes can board?",
              a: "Ask the admissions office about your child’s class. They will also talk to you and your child about whether boarding is the right step now.",
            },
          ]}
        />
      </Section>
      <Invite title="See a room, meet the boarders" programme="Boarding" />
    </>
  );
}
