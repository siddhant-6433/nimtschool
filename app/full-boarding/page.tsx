import type { Metadata } from "next";
import { EnquiryButton } from "@/components/Enquiry";
import { FaqSchema } from "@/components/Schema";
import {
  Clip,
  Faqs,
  Hero,
  Invite,
  Lit,
  Photo,
  Points,
  Section,
} from "@/components/ui";
import { HOURS, clock } from "@/lib/day";
import { QUESTIONS } from "@/lib/questions";

export const metadata: Metadata = {
  title: "Boarding school in Ghaziabad",
  description:
    "Boarding at NIMT Beacon School, Ghaziabad: a CBSE school with a hostel, daily meals, supervised study and sport. See a boarder’s day hour by hour.",
  alternates: { canonical: "/full-boarding" },
  openGraph: { images: ["/share/boarding.jpg"] },
};

const FAQS = QUESTIONS.filter((x) => x.topic === "Boarding");

const DAY = [
  [clock(HOURS.wake, true), "Wake up"],
  ["6:30 AM", "Morning exercise"],
  ["7:00 AM", "Bath and get ready"],
  ["7:45 AM", "Breakfast"],
  ["8:10 AM", "Leave for school"],
  [clock(HOURS.start, true), "School"],
  [clock(HOURS.lessonsEnd, true), "Lunch"],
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
        path="/full-boarding"
        title="Boarding"
        text="A bed of their own, friends down the corridor and a routine that holds the day together. Boarders study at the same CBSE school as our day students."
        photo="hostel-morning"
        alt="Boarders sitting cross legged on the grass for morning exercise"
      >
        <EnquiryButton kind="apply" programme="Boarding" className="btn btn-brand">
          Apply for boarding
        </EnquiryButton>
        <EnquiryButton
          kind="visit"
          className="btn btn-line hover:bg-white hover:text-brand-deep"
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
              className="grid break-inside-avoid grid-cols-[6.5rem_1fr] border-t border-[#e8dcb8] py-3"
            >
              <time className="font-semibold tabular-nums text-brand-deep">{t}</time>
              <span className="text-ink">{d}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        title={
          <>
            In <Lit>the hostel</Lit>
          </>
        }
      >
        <div className="grid gap-x-6 gap-y-9 lg:grid-cols-[3fr_2fr]">
          <Photo
            name="hostel-room-wide"
            alt="A hostel room with three made beds, chairs at a long desk, a side cupboard and a door to the next room"
            ratio="aspect-[5/4] lg:aspect-auto lg:h-[calc(100%-2.3rem)]"
            sizes="(min-width: 1024px) 60vw, 100vw"
            caption="A room for three, with a long desk. Choose AC or non-AC."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <Photo
              name="hostel-meal"
              alt="Boarders in uniform eating together at a long table"
              ratio="aspect-[3/2]"
              caption="Breakfast, lunch, an evening snack and dinner, together"
            />
            <Photo
              name="school-bus"
              alt="Students in uniform climbing into the yellow school bus"
              ratio="aspect-[3/2]"
              caption="After breakfast the bus takes boarders to class"
            />
          </div>
        </div>
      </Section>

      <Section
        tone="sky"
        title={
          <>
            Is your child <Lit>ready to board?</Lit>
          </>
        }
        text="Children settle sooner when they have helped to choose. A few things to try before you decide."
      >
        <Points
          items={[
            {
              title: "A few nights away",
              text: "Let them stay with grandparents or cousins without you. How they talk about it afterwards tells you a lot.",
            },
            {
              title: "Small jobs of their own",
              text: "Folding clothes, packing a bag, getting up to an alarm. Boarders do these every day, and practice makes the first week easier.",
            },
            {
              title: "A visit together",
              text: "Let your child ask the questions. Where do I sleep? Who do I go to at night? What is for dinner?",
            },
          ]}
        />
      </Section>

      <Section tone="cream" title="Before you decide">
        <FaqSchema items={FAQS} />
        <Faqs
          items={FAQS}
        />
      </Section>
      <Invite title="See a room, meet the boarders" programme="Boarding" />
    </>
  );
}
