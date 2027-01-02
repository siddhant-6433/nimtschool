import type { Metadata } from "next";
import { Hero, Invite, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Vision and mission",
  description:
    "The vision, mission and nine values that guide NIMT Beacon School, Ghaziabad.",
  alternates: { canonical: "/vision-mission" },
};

const MISSION = [
  "Give good teaching in a happy place.",
  "Encourage curiosity and careful thinking.",
  "Build creative skills and practical problem solving.",
  "Grow confidence and self-discipline.",
  "Respect each child’s own pace.",
  "Raise learners who go on discovering for life.",
];

const VALUES = [
  ["Respect", "for people, their backgrounds and their opinions"],
  ["Integrity", "being honest and owning what we do"],
  ["Excellence", "doing our best in class, in sport and in art"],
  ["Kindness", "being gentle and helpful to everyone"],
  ["Innovation", "trying new ideas to solve problems"],
  ["Responsibility", "for our school, our community and our surroundings"],
  ["Leadership", "taking the first step and helping others along"],
  ["Teamwork", "sharing the task and the success"],
  ["Curiosity", "asking, and then asking again"],
];

export default function VisionMission() {
  return (
    <>
      <Hero
        path="/vision-mission"
        title="Vision and mission"
        text="To inspire confident learners, responsible citizens and compassionate leaders who make a positive difference in the world."
        photo="playground"
        alt="The school playground in front of the main building"
      />
      <Section title="What we set out to do">
        <ul className="marks grid max-w-4xl gap-x-12 gap-y-4 text-lg text-ink sm:grid-cols-2">
          {MISSION.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </Section>
      <Section tone="cream" title="Nine values we return to">
        <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map(([k, v]) => (
            <div key={k} className="border-t border-[#e4d8c4] py-5">
              <dt className="text-xl font-bold text-ink">{k}</dt>
              <dd className="mt-1 leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Invite />
    </>
  );
}
