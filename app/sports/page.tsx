import type { Metadata } from "next";
import Link from "next/link";
import { Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sports",
  description:
    "Sport at NIMT Beacon School, Ghaziabad: the annual athletic meet, kho kho, running lanes and lawns, an inter-school athletics meet and an Asian shooting medallist.",
  alternates: { canonical: "/sports" },
};

export default function Sports() {
  return (
    <>
      <Hero
        path="/sports"
        title="Sports"
        text="Children run, climb and play every day, and some of them go a long way with it."
        photo="meet-start"
        alt="A student crouched at the start line on the school lawn with staff standing by"
      />
      <Section
        title="The annual athletic meet"
        text="On November 14, 2026, the school lawn was marked into lanes for races and drills."
      >
        <div className="grid gap-x-6 gap-y-9 md:grid-cols-2">
          <Photo
            name="meet-drill"
            alt="Students in white shirts leaping with pom-poms on the lawn"
            sizes="(min-width: 768px) 50vw, 100vw"
            caption="A drill with pom-poms"
          />
          <Photo
            name="meet-watching"
            alt="Students sitting together on the lawn, watching the meet"
            sizes="(min-width: 768px) 50vw, 100vw"
            caption="Watching from the lawn"
          />
          <Photo
            name="meet-bend"
            alt="Three students running round a curve marked in white on the lawn"
            sizes="(min-width: 768px) 50vw, 100vw"
            caption="Round the bend"
          />
          <Photo
            name="meet-straight"
            alt="Two young children running down the marked lanes as staff watch"
            sizes="(min-width: 768px) 50vw, 100vw"
            caption="Down the straight"
          />
          <Photo
            name="awards-2026"
            alt="Students in uniform holding certificates and trophies in front of the athletic meet banner, with their teachers"
            className="md:col-span-2"
            ratio="aspect-[4/3] sm:aspect-[21/9]"
            sizes="100vw"
            caption="Certificates and trophies from the athletic meet and the Ghaziabad yoga festival and state yoga championship"
          />
        </div>
      </Section>
      <Section
        title="The year before"
        text="On August 30, 2025, younger and older students lined up for their races in turn."
      >
        <div className="grid gap-x-6 gap-y-9 md:grid-cols-3">
          <Photo
            name="meet-2025-start"
            alt="Five young children at the start line as the starter raises the clappers"
            caption="Waiting for the clap"
          />
          <Photo
            name="meet-2025-crouch"
            alt="Six children crouched and ready to run, the starter behind them"
            caption="Ready to run"
          />
          <Photo
            name="meet-2025-ready"
            alt="Four older students lined up to start as classmates and staff look on"
            caption="The older students line up"
          />
        </div>
      </Section>
      <Section
        tone="cream"
        title="Kho kho on our lawn"
        text="On December 5 and 6, 2026, the school was the venue for the Ghaziabad Kho Kho Sanagam, an event by Divya Yogmay Yog Sports Federation."
      >
        <div className="grid gap-x-6 gap-y-9 md:grid-cols-3">
          <Photo
            name="kho-kho"
            alt="Kho kho players in the middle of a chase on the school lawn, with spectators by the red brick building"
            className="md:col-span-2"
            ratio="aspect-[4/3] md:aspect-[3/2]"
            sizes="(min-width: 768px) 66vw, 100vw"
            caption="A chase in full run"
          />
          <Photo
            name="kho-kho-lamp"
            alt="Three guests lighting a lamp in front of a figure of Saraswati"
            ratio="aspect-[4/3] md:aspect-auto md:h-[calc(100%-2.3rem)]"
            caption="Lighting the lamp"
          />
        </div>
      </Section>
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
