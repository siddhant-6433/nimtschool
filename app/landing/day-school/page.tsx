import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { QUESTIONS } from "@/lib/questions";
import { DAY_BOARDING_END, LESSONS_END, START } from "@/lib/day";

export const metadata: Metadata = {
  title: "CBSE day school in Avantika, Ghaziabad",
  description:
    "NIMT Beacon School, Avantika: a CBSE day school from Pre-Nursery to Class 12, with laboratories, a library, lawns, a school bus and day boarding until 5 PM. Admissions open for 2027-28.",
  alternates: { canonical: "/landing/day-school" },
  openGraph: { images: ["/share/day-school.jpg"] },
};

const PICK = [
  "Which classes",
  "How old",
  "Which board",
  "What are the school timings",
  "What happens in day boarding",
  "Is there a school bus",
  "How do I get the fees",
  "When can we visit",
];

export default function DaySchoolLanding() {
  return (
    <Landing
      kicker="CBSE school in Avantika, Ghaziabad. Admissions open for 2027-28"
      title="One school, from first words to Class 12."
      text="Lessons, laboratories, books and a proper lawn to run on, close to home in Ghaziabad."
      points={[
        "CBSE, Pre-Nursery to Class 12",
        "Five laboratories and a library",
        "School bus, by distance",
        `Day boarding until ${DAY_BOARDING_END}, if you work late`,
      ]}
      programme="Day school"
      source="landing-day-school"
      formTitle="Ask about a seat"
      shots={[
        {
          name: "playground",
          alt: "Blue and yellow slides on the school lawn in front of the red brick building",
          caption: "The playground, in view of the classrooms",
        },
        {
          name: "craft-table",
          alt: "Primary students and their teachers around a table of handmade crafts",
          caption: "Primary students with the crafts they made",
        },
        {
          name: "chemistry-lab",
          alt: "Bottles and beakers on a bench in the chemistry laboratory",
          caption: "The chemistry laboratory",
        },
      ]}
      dayTitle="Day school or day boarding"
      day={[
        [START, "The school day begins"],
        ["Morning", "Lessons, laboratories and the library"],
        [LESSONS_END, "Day school children go home"],
        ["After lessons", "Day boarders have lunch at school"],
        ["Then", "Homework in supervised study"],
        [`Until ${DAY_BOARDING_END}`, "Games and play, then home with the work done"],
      ]}
      film={{
        name: "parent-1",
        poster: "/clips/parent-1.jpg",
        label: "Vivan’s parent, Class 5, talks about the school",
        title: "Hear it from a parent",
        text: "Vivan’s parent, Class 5, on what the school is like for their family.",
      }}
      faqs={QUESTIONS.filter((x) => PICK.some((q) => x.q.startsWith(q)))}
      closing="Come and see it on a working day."
    />
  );
}
