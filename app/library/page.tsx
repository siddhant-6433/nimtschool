import type { Metadata } from "next";
import { Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Library",
  description:
    "The library at NIMT Beacon School, Ghaziabad: more than 3,000 books and long tables to read at.",
  alternates: { canonical: "/library" },
};

export default function Library() {
  return (
    <>
      <Hero
        path="/library"
        title="Library"
        text="More than 3,000 books and long, quiet tables to read them at."
        photo="library"
        alt="A long reading table running towards shelves of books"
      />
      <Section title="A place to read and to make">
        <div className="grid items-center gap-9 lg:grid-cols-[1.4fr_1fr]">
          <Photo
            name="craft-table"
            alt="Students and teachers around a table of crafts, with book shelves behind them"
            ratio="aspect-[5/3]"
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
          <p className="lede">
            Students come to borrow, to look things up and to work together.
            Some days the tables fill with craft instead, like this display by
            primary students and their teachers.
          </p>
        </div>
      </Section>
      <Invite />
    </>
  );
}
