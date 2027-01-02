import type { Metadata } from "next";
import { Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos of the campus, classrooms, hostel and celebrations at NIMT Beacon School, Ghaziabad.",
  alternates: { canonical: "/gallery" },
};

const SETS = [
  {
    title: "Celebrations",
    photos: [
      ["annual-function", "Folk dance at the school function"],
      ["prize-day", "Prize giving"],
      ["/photo-1427504494785-3a9ca7044f45.webp", "Janmashtami in the classroom"],
      ["/photo-1564981797816-1043664bf78d.webp", "Janmashtami, dressed for the part"],
      ["/photo-1544717305-2782549b5136.webp", "Christmas"],
      ["craft-table", "A display of craft by primary students"],
    ],
  },
  {
    title: "Campus",
    photos: [
      ["campus-view", "The lawn and main building"],
      ["playground", "The playground"],
      ["front-lawn", "The front lawn"],
      ["garden-path", "The garden path"],
      ["track", "Running lanes"],
      ["gate", "The school gate"],
    ],
  },
  {
    title: "Learning spaces and hostel",
    photos: [
      ["library", "Library"],
      ["chemistry-lab", "Chemistry laboratory"],
      ["computer-lab", "Computer laboratory"],
      ["reception", "Reception"],
      ["hostel-room", "A hostel room"],
      ["hostel-meal", "Breakfast in the hostel"],
    ],
  },
];

export default function Gallery() {
  return (
    <>
      <Hero
        path="/gallery"
        title="Gallery"
        text="The school as it is: festivals, lessons, lawns and the hostel."
        photo="annual-function"
        alt="Students dancing in traditional costume on a lit stage"
      />
      {SETS.map((s, i) => (
        <Section
          key={s.title}
          title={s.title}
          tone={i % 2 ? "cream" : "white"}
        >
          <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {s.photos.map(([name, text]) => (
              <Photo sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" key={name} name={name} alt={text} caption={text} />
            ))}
          </div>
        </Section>
      ))}
      <Invite />
    </>
  );
}
