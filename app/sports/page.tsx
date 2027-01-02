import type { Metadata } from "next";
import Link from "next/link";
import { Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sports",
  description:
    "Sport at NIMT Beacon School, Ghaziabad: running lanes, lawns and playground, an inter-school athletics meet and an Asian shooting medallist.",
  alternates: { canonical: "/sports" },
};

export default function Sports() {
  return (
    <>
      <Hero
        path="/sports"
        title="Sports"
        text="Children run, climb and play every day, and some of them go a long way with it."
        photo="track"
        alt="Three marked running lanes beside the school building"
      />
      <Section title="Space to move">
        <div className="grid gap-8 md:grid-cols-3">
          <Photo
            name="track-tall"
            alt="Running lanes numbered one to three"
            caption="Marked running lanes"
          />
          <Photo
            name="big-lawn"
            alt="The large lawn"
            caption="An open lawn for games"
          />
          <Photo
            name="hostel-morning"
            alt="Boarders doing morning exercise on the grass"
            caption="Boarders start the day with exercise"
          />
        </div>
      </Section>
      <Section
        tone="cream"
        title="Fifteen schools, two days, one meet"
        text="NIMT School hosted a two-day inter-school athletics meet at the Police Lines ground in Govindpuram. Our own students won the 800 metres and took second place in the 100 and 200 metres."
      >
        <Link href="/achievements" className="link">
          Read about the meet and our Asian silver medallist
        </Link>
      </Section>
      <Invite />
    </>
  );
}
