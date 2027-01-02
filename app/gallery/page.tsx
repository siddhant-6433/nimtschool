import type { Metadata } from "next";
import { Hero, Invite, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos of festivals, stage shows, sports, lessons, lunch, campus, classrooms and hostel at NIMT Beacon School, Ghaziabad.",
  alternates: { canonical: "/gallery" },
};

const SETS = [
  {
    title: "Celebrations",
    photos: [
      ["independence-day", "A salute on Independence Day"],
      ["independence-costume", "Dressed up for Independence Day"],
      ["independence-everyone", "Everyone together on Independence Day"],
      ["independence-flags", "Flags in hand, watching the Independence Day show"],
      ["janmashtami-2026", "Janmashtami, dressed for the part"],
      ["janmashtami-lawn", "Janmashtami on the lawn"],
      ["christmas-2026", "Christmas in the school auditorium"],
      ["grandparents-game", "A ball game on Grandparents’ Day, October 2024"],
      ["craft-table", "A display of craft by primary students"],
    ],
  },
  {
    title: "Unity in Diversity, on stage in December 2025",
    photos: [
      ["unity-states", "Small dancers dressed for different states of India", "wide"],
      ["unity-lamp", "Lighting the lamp to begin"],
      ["unity-freedom", "“Freedom for all”, acted on stage"],
      ["unity-skirts", "Skirts swirling in a folk dance"],
      ["annual-function", "Dandiya"],
      ["unity-bhangra", "Bhangra"],
      ["unity-song", "An action song by the little ones"],
      ["unity-yoga", "Yoga, held steady"],
      ["unity-mime", "A scene without words"],
      ["unity-costumes", "Dances of many regions, together at the end"],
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
    title: "Sport",
    photos: [
      ["meet-start", "On the mark, November 2026"],
      ["meet-drill", "A drill with pom-poms"],
      ["meet-bend", "Round the bend"],
      ["meet-straight", "Down the straight"],
      ["meet-watching", "Watching the athletic meet"],
      ["kho-kho", "Kho kho, played at the school"],
      ["meet-2025-crouch", "Ready to run, August 2025"],
      ["meet-2025-start", "Waiting for the clap, August 2025"],
      ["meet-2025-ready", "The older students line up, August 2025"],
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
        text="The school as it is: festivals, stage shows, lessons, lawns and the hostel."
        photo="unity-dance"
        alt="Students in blue and yellow costume dancing hand in hand on a stage edged with paper flowers"
      />
      {SETS.map((s, i) => (
        <Section
          key={s.title}
          title={s.title}
          tone={i % 2 ? "cream" : "white"}
        >
          <div className="grid grid-flow-row-dense gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {s.photos.map(([name, text, wide]) => (
              <Photo
                key={name}
                name={name}
                alt={text}
                caption={text}
                className={wide ? "sm:col-span-2 lg:col-span-3" : ""}
                ratio={wide ? "aspect-[4/3] sm:aspect-[5/2]" : "aspect-[4/3]"}
                sizes={
                  wide
                    ? "100vw"
                    : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                }
              />
            ))}
          </div>
        </Section>
      ))}
      <Invite />
    </>
  );
}
