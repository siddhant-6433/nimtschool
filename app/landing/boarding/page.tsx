import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { QUESTIONS } from "@/lib/questions";
import { HOURS, clock } from "@/lib/day";

export const metadata: Metadata = {
  title: "CBSE boarding school in Ghaziabad, Delhi NCR",
  description:
    "Boarding at NIMT Beacon School, Ghaziabad: a CBSE school up to Class 12, four meals a day, supervised study, games and AC or non-AC rooms. Admissions open for 2027-28.",
  alternates: { canonical: "/landing/boarding" },
  openGraph: { images: ["/share/boarding.jpg"] },
};

export default function BoardingLanding() {
  return (
    <Landing
      kicker="CBSE boarding school in Ghaziabad. Admissions open for 2027-28"
      title="A steady day, and friends down the corridor."
      text="Your child lives in our hostel and studies at the same CBSE school as our day students, up to Class 12."
      points={[
        "Breakfast, lunch, snack and dinner every day",
        "Supervised study in the afternoon and the evening",
        "Games every day",
        "AC and non-AC rooms",
      ]}
      programme="Boarding"
      source="landing-boarding"
      formTitle="Ask about boarding"
      shots={[
        {
          name: "hostel-room-wide",
          alt: "A hostel room with three made beds, chairs at a long desk and a side cupboard",
          caption: "A room for three, with a long desk",
        },
        {
          name: "hostel-meal",
          alt: "Boarders in uniform eating together at a long table",
          caption: "Breakfast before school",
        },
        {
          name: "hostel-morning",
          alt: "Boarders sitting cross legged on the grass",
          caption: "Morning exercise on the grass",
        },
      ]}
      dayTitle="A boarder’s day"
      day={[
        [clock(HOURS.wake, true), "Up, morning exercise and a bath"],
        ["7:45 AM", "Breakfast, then the bus to class"],
        [clock(HOURS.start, true), "School with the rest of the class"],
        [clock(HOURS.lessonsEnd, true), "Lunch"],
        ["2:30 PM", "Supervised study"],
        ["4:30 PM", "Games and sport"],
        ["6:00 PM", "Evening study"],
        ["7:30 PM", "Dinner"],
        ["8:00 PM", "Reading, then lights off by 10"],
      ]}
      film={{
        name: "hostel-day",
        poster: "/photos/hostel-friends.webp",
        label: "Boarders show their morning in the hostel",
        title: "Let the boarders show you",
        text: "Follow them through a morning, from waking up to catching the bus to class. The film is just over a minute long.",
      }}
      faqs={QUESTIONS.filter(
        (x) =>
          x.topic === "Boarding" ||
          x.q.startsWith("Which board") ||
          x.q.startsWith("How do I get the fees") ||
          x.q.startsWith("When are fees"),
      )}
      closing="See a room and meet the boarders."
    />
  );
}
