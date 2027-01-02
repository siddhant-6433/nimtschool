import type { Metadata } from "next";
import { Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos of festivals, sports, lessons, lunch, campus, classrooms and hostel at NIMT Beacon School, Ghaziabad.",
  alternates: { canonical: "/gallery" },
};

const SETS = [
  {
    title: "Celebrations",
    photos: [
      ["independence-day", "A salute on Independence Day"],
      ["folk-dance", "A folk dance on Independence Day"],
      ["independence-costume", "Dressed up for Independence Day"],
      ["independence-everyone", "Everyone together on Independence Day"],
      ["janmashtami-2026", "Janmashtami, dressed for the part"],
      ["janmashtami-lawn", "Janmashtami on the lawn"],
      ["christmas-2026", "Christmas in the school auditorium"],
      ["annual-function", "Folk dance at the school function"],
      ["craft-table", "A display of craft by primary students"],
    ],
  },
  {
    title: "School days",
    photos: [
      ["classroom", "In class"],
      ["lunch-room", "Lunch together"],
      ["class-lawn", "A class out on the lawn"],
      ["mehndi", "Mehndi designs"],
      ["class-turf", "A class and their teacher"],
      ["climbing-bars", "On the climbing bars"],
    ],
  },
  {
    title: "On the lawn, November and December 2026",
    photos: [
      ["meet-start", "On the mark"],
      ["meet-drill", "A drill with pom-poms"],
      ["meet-bend", "Round the bend"],
      ["meet-straight", "Down the straight"],
      ["meet-watching", "Watching the athletic meet"],
      ["kho-kho", "Kho kho, played at the school"],
    ],
  },
  {
    title: "Campus",
    photos: [
      ["campus-view", "The lawn and main building"],
      ["playground", "The playground"],
      ["front-lawn", "The front lawn"],
      ["school-above", "The school seen from above"],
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
