import type { Metadata } from "next";
import { Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Laboratories",
  description:
    "Physics, chemistry, biology, mathematics and computer laboratories at NIMT Beacon School, Ghaziabad.",
  alternates: { canonical: "/laboratories" },
};

export default function Laboratories() {
  return (
    <>
      <Hero
        path="/laboratories"
        title="Laboratories"
        text="Physics, chemistry, biology, mathematics and computers each have a laboratory, so students can test what the textbook says."
        photo="chemistry-lab"
        alt="Bottles, burners and beakers on a granite bench"
      />
      <Section title="Take a look">
        <div className="grid gap-x-6 gap-y-9 md:grid-cols-2">
          <Photo
            name="chemistry-lab"
            alt="Reagent bottles and beakers on the chemistry bench"
            sizes="(min-width: 768px) 50vw, 100vw"
            caption="Chemistry: benches with burners, reagents and glassware"
          />
          <Photo
            name="biology-lab"
            alt="Specimens and charts around the biology laboratory"
            sizes="(min-width: 768px) 50vw, 100vw"
            caption="Biology: models, specimens and charts within reach"
          />
          <Photo
            name="computer-lab"
            alt="Rows of desktop computers"
            className="md:col-span-2"
            ratio="aspect-[3/2] md:aspect-[21/9]"
            sizes="100vw"
            caption="Computers: rows of desktops with a board at the front for teaching"
          />
        </div>
      </Section>
      <Invite title="Ask to see a practical" />
    </>
  );
}
