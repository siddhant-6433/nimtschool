import { House, Moon, Sun, Utensils } from "lucide-react";
import { HOURS, clock } from "@/lib/day";

const FROM = HOURS.wake;
const TO = HOURS.lightsOff;
/** Where an hour falls along the scale, in percent. */
const at = (h: number) => `${((h - FROM) / (TO - FROM)) * 100}%`;

const TICKS = Array.from({ length: (TO - FROM) / 2 + 1 }, (_, i) => FROM + i * 2);

type Part = { from: number; to: number; name: string };

const { start, lessonsEnd, dayBoardingEnd, wake, lightsOff } = HOURS;

const DAYS: {
  name: string;
  hours: string;
  text: string;
  from: number;
  to: number;
  bar: string;
  after?: string;
  parts: Part[];
  meals?: number[];
}[] = [
  {
    name: "Day school",
    hours: `${clock(start)} to ${clock(lessonsEnd)}`,
    text: "Lessons, labs, library and play, then home for the afternoon.",
    from: start,
    to: lessonsEnd,
    bar: "bg-page text-ink",
    after: "Home for the afternoon",
    parts: [{ from: start, to: lessonsEnd, name: "Lessons, labs, library and play" }],
  },
  {
    name: "Day boarding",
    hours: `${clock(start)} to ${clock(dayBoardingEnd)}`,
    text: "The same school day, then lunch, homework and play before home.",
    from: start,
    to: dayBoardingEnd,
    bar: "bg-sun text-ink",
    after: "Home with homework done",
    parts: [
      { from: start, to: lessonsEnd, name: "The same school day" },
      { from: lessonsEnd, to: dayBoardingEnd, name: "Lunch, homework, play" },
    ],
  },
  {
    name: "Boarding",
    hours: `${clock(wake)} to lights off by ${clock(lightsOff)}`,
    text: "Exercise, school with the day students, study, games and reading, with four meals together.",
    from: wake,
    to: lightsOff,
    bar: "bg-brand text-white",
    parts: [
      { from: wake, to: 7.7, name: "Up, exercise" },
      { from: start, to: lessonsEnd, name: "School, with the day students" },
      { from: 14.5, to: 16.5, name: "Study" },
      { from: 16.5, to: 17.65, name: "Games" },
      { from: 18.1, to: 19.5, name: "Study" },
      { from: 20, to: 21.5, name: "Reading" },
    ],
    meals: [7.95, 14.25, 17.87, 19.75],
  },
];

/**
 * Three lengths of school day on one scale from morning to night. The drawing
 * is hidden from screen readers, which get each day's hours and words instead.
 * On narrow screens those words show under each bar, as they cannot fit in it.
 */
export default function DayLengths() {
  return (
    <div className="pr-4 sm:pr-7">
      <div aria-hidden className="relative h-16">
        <Sun className="absolute top-0 size-7 -translate-x-1/2 fill-current" style={{ left: at(9) }} />
        <Moon className="absolute top-0 size-6 -translate-x-1/2 fill-current" style={{ left: at(21) }} />
        {TICKS.map((h, i) => (
          <span
            key={h}
            className={`absolute bottom-0 flex flex-col gap-1 text-sm font-medium leading-none after:h-2 after:w-0.5 after:rounded after:bg-ink/60 ${i === 0 ? "items-start" : "-translate-x-1/2 items-center"} ${i % 2 ? "max-lg:hidden" : ""}`}
            style={{ left: at(h) }}
          >
            {clock(h)}
          </span>
        ))}
      </div>
      <ul className="mt-6 grid gap-8 xl:gap-7">
        {DAYS.map((d) => (
          <li key={d.name}>
            <div
              className="flex flex-wrap items-baseline gap-x-4 xl:pl-[var(--from)]"
              style={{ "--from": at(d.from) } as React.CSSProperties}
            >
              <h3 className="text-xl font-bold sm:text-2xl">{d.name}</h3>
              <p className="font-semibold">{d.hours}</p>
              {d.meals && (
                <p aria-hidden className="ml-auto flex items-center gap-2 text-sm font-medium">
                  <span className="grid size-6 place-items-center rounded-full bg-white">
                    <Utensils className="size-3.5" />
                  </span>
                  A meal together
                </p>
              )}
            </div>
            <div aria-hidden className="relative mt-2.5 h-10 sm:h-14">
              <div
                className={`absolute inset-y-0 rounded-full border-[3px] border-white ${d.bar}`}
                style={{ left: at(d.from), right: `calc(100% - ${at(d.to)})` }}
              />
              {d.parts.map((p, i) => (
                <span
                  key={p.from}
                  className={`absolute inset-y-0 hidden items-center whitespace-nowrap text-[0.95rem] font-medium xl:flex ${d.bar.split(" ")[1]} ${i && p.from === lessonsEnd ? "before:mr-3 before:h-8 before:w-0.5 before:bg-ink/60" : p.from === start || p.from === wake ? "pl-6" : "justify-center"}`}
                  style={{ left: at(p.from), width: `calc(${at(p.to)} - ${at(p.from)})` }}
                >
                  {p.name}
                </span>
              ))}
              {d.meals?.map((m) => (
                <span
                  key={m}
                  className="absolute top-1/2 grid size-3 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink sm:size-7"
                  style={{ left: at(m) }}
                >
                  <Utensils className="hidden size-4 sm:block" />
                </span>
              ))}
              <span
                className={`absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white text-sun sm:size-16 ${d.after ? "bg-brand" : "bg-ink"}`}
                style={{ left: at(d.to) }}
              >
                {d.after ? (
                  <House className="size-5 sm:size-7" />
                ) : (
                  <Moon className="size-5 fill-current sm:size-7" />
                )}
              </span>
              {d.after && (
                <span
                  className="absolute inset-y-0 hidden items-center whitespace-nowrap pl-12 font-medium xl:flex"
                  style={{ left: at(d.to) }}
                >
                  {d.after}
                </span>
              )}
            </div>
            <p className="mt-2.5 max-w-xl leading-relaxed xl:sr-only">{d.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
