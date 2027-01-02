import type { Metadata } from "next";
import Link from "next/link";
import { Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Campus",
  description:
    "See the NIMT Beacon School campus in Avantika, Ghaziabad: red brick classrooms, lawns, a playground, laboratories and a library, in real photos.",
  alternates: { canonical: "/campus" },
};

export default function Campus() {
  return (
    <>
      <Hero
        path="/campus"
        title="Around the campus"
        text="Red brick, big trees and a lot of green. Every picture here is the school as it looks now, most of them taken in November 2026."
        photo="campus-view"
        alt="The lawn, playground and brick building seen from above"
      />
      <Section title="Outside">
        <div className="grid gap-x-6 gap-y-9 md:grid-cols-6">
          <Photo
            name="playground"
            alt="Slides and climbing frame on the lawn"
            className="md:col-span-4"
            ratio="aspect-[3/2]"
            sizes="(min-width: 768px) 66vw, 100vw"
            caption="The playground, in view of the classrooms"
          />
          <Photo
            name="slides-tall"
            alt="Blue and yellow slides under a tree"
            className="md:col-span-2"
            ratio="aspect-[3/2] md:aspect-auto md:h-[calc(100%-2.3rem)]"
            caption="Slides, swings and a climbing frame"
          />
          <Photo
            name="front-lawn"
            alt="Large round trees shading the front lawn"
            className="md:col-span-3"
            sizes="(min-width: 768px) 50vw, 100vw"
            caption="The front lawn and its old trees"
          />
          <Photo
            name="garden-path"
            alt="A paved path between the building and a row of plants"
            className="md:col-span-3"
            sizes="(min-width: 768px) 50vw, 100vw"
            caption="The garden path beside the classrooms"
          />
        </div>
      </Section>
      <Section tone="cream" title="Inside">
        <div className="grid gap-x-6 gap-y-9 md:grid-cols-3">
          <Photo
            name="reception"
            alt="The reception with coloured umbrellas hung from the ceiling"
            caption="Reception, where your visit starts"
          />
          <Photo
            name="biology-lab"
            alt="Benches in the biology laboratory"
            caption="Biology laboratory"
          />
          <Photo
            name="library"
            alt="Reading tables in the library"
            caption="Library"
          />
        </div>
        <p className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
          <Link className="link" href="/laboratories">
            Laboratories
          </Link>
          <Link className="link" href="/library">
            Library
          </Link>
          <Link className="link" href="/sports">
            Sports
          </Link>
          <Link className="link" href="/gallery">
            All photos
          </Link>
        </p>
      </Section>
      <Invite title="It is better in person" />
    </>
  );
}
