import type { Metadata } from "next";
import { Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Sanskriti Bana’s Asian Shooting Championship silver, the inter-school athletics meet and more from NIMT Beacon School, Ghaziabad.",
  alternates: { canonical: "/achievements" },
};

export default function Achievements() {
  return (
    <>
      <Hero
        path="/achievements"
        title="Achievements"
        text="Medals, meets and moments on stage, with the newspaper cuttings to go with them."
        photo="prize-day"
        alt="Students with medals on stage beside teachers and guests"
      />
      <section>
        <div className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="h2">Asian silver for Sanskriti Bana</h2>
            <p className="lede mt-4">
              Sanskriti was part of the Indian team that won silver in the 10
              metre air pistol event at the 15th Asian Shooting Championship in
              South Korea. The school welcomed her home with a felicitation.
            </p>
            <Photo
              name="/photo-1581093458791-9f3c3900df4b.webp"
              alt="Sanskriti Bana with her medal, standing with her teachers"
              className="mt-8"
              ratio="aspect-[16/9]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <Photo
            name="/photo-1541829016-215cf3913990.webp"
            alt="Hindi newspaper report on the school welcoming Sanskriti Bana after her silver medal"
            ratio="aspect-[1345/1170]"
            sizes="(min-width: 1024px) 50vw, 100vw"
            caption="Reported in Dainik Jagran, Ghaziabad"
          />
        </div>
      </section>
      <Section
        tone="cream"
        title="The inter-school athletics meet"
        text="Students from 15 schools ran at the Police Lines ground in Govindpuram in a two-day meet hosted by NIMT School. Our students won the 800 metres and finished second in the 100 and 200 metres."
      >
        <div className="grid gap-8 md:grid-cols-2">
          <Photo
            name="/photo-1597848212624-a19eb35e2651.webp"
            alt="Hindi newspaper report on 15 schools taking part in the athletics meet"
            ratio="aspect-[1469/1071]"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <Photo
            name="/photo-1567057419565-4349c49d8a04.webp"
            alt="Hindi newspaper report on the results of the athletics meet"
            ratio="aspect-[1495/1052]"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </Section>
      <Section
        title="Medals, trophies and certificates"
        text="Students with their certificates, medals and trophies from the school’s annual athletic meet and the Ghaziabad yoga festival and state yoga championship."
      >
        <Photo
          name="awards-2026"
          alt="Students in uniform holding certificates and trophies in front of the athletic meet banner, with their teachers"
          ratio="aspect-[4/3] sm:aspect-[21/9]"
          sizes="100vw"
        />
      </Section>
      <Section tone="cream" title="On stage">
        <div className="grid gap-8 md:grid-cols-2">
          <Photo
            name="annual-function"
            alt="Students in bright traditional costume dancing on stage"
            sizes="(min-width: 768px) 50vw, 100vw"
            caption="Dandiya at Unity in Diversity, December 2025"
          />
          <Photo
            name="folk-dance"
            alt="Students in red and gold costume holding a dance pose in the school auditorium"
            sizes="(min-width: 768px) 50vw, 100vw"
            caption="A folk dance on Independence Day"
          />
        </div>
      </Section>
      <Invite />
    </>
  );
}
