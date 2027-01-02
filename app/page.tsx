import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Chairman from "@/components/Chairman";
import ClassFinder from "@/components/ClassFinder";
import { EnquiryButton } from "@/components/Enquiry";
import EnquiryForm from "@/components/EnquiryForm";
import Framed from "@/components/Framed";
import DayLengths from "@/components/DayLengths";
import { Faqs, Hero, Lit, More, Photo, Section } from "@/components/ui";
import Parents from "@/components/Parents";
import { FaqSchema } from "@/components/Schema";
import WhatsApp from "@/components/WhatsApp";
import { DAY_BOARDING_END, LESSONS_END, START } from "@/lib/day";
import { QUESTIONS } from "@/lib/questions";
import { ADMISSION_STEPS, SCHOOL, STAGES } from "@/lib/school";
import { VISIT_HOURS } from "@/lib/visit";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const WAYS = [
  {
    name: "Day school",
    href: "/day-school",
    hours: `${START} to ${LESSONS_END}`,
    photo: "gate",
    alt: "The school’s yellow gatehouse and entrance",
    list: ["Pre-Nursery to Class 12", "School bus by distance"],
  },
  {
    name: "Day boarding",
    href: "/day-boarding",
    hours: `${START} to ${DAY_BOARDING_END}`,
    photo: "slides-tall",
    alt: "Blue and yellow slides on the lawn under a tree",
    list: ["Lunch at school", "Homework done, then time to play"],
  },
  {
    name: "Boarding",
    href: "/full-boarding",
    hours: "Living in the school hostel",
    photo: "hostel-room-wide",
    alt: "A hostel room with three made beds, chairs at a long desk and a side cupboard",
    list: ["Four meals, study and games daily", "AC and non-AC rooms"],
  },
];

const TILES = [
  ["/campus", "campus-view", "Lawns and a playground", "The school lawn, trees and red brick building seen from above", "col-span-2 md:col-span-4 md:row-span-2"],
  ["/laboratories", "chemistry-lab", "Five laboratories", "Bottles and beakers on a bench in the chemistry laboratory", "md:col-span-2"],
  ["/library", "library", "A library to read in", "A long reading table with shelves of books behind it", "md:col-span-2"],
  ["/sports", "meet-drill", "Sports on the lawn", "Students leaping in a pom-pom drill on the school lawn", "col-span-2"],
  ["/gallery", "independence-day", "Festivals together", "Young children in costume saluting on Independence Day in the school auditorium", "col-span-2"],
  ["/gallery", "unity-dance", "A stage for everyone", "Students in blue and yellow costume dancing hand in hand on stage", "col-span-2"],
];

const FAQS = QUESTIONS.filter((x) => x.home);

export default function Home() {
  return (
    <>
      <FaqSchema items={FAQS} />
      <Hero
        big
        title="Every child, a light of their own."
        text="A CBSE school in Avantika, Ghaziabad, for Pre-Nursery to Class 12. Come for the day, stay on after lessons, or live with us."
        photo="playground"
        alt="Blue and yellow slides on the school lawn in front of the red brick building"
      >
        <EnquiryButton kind="visit" className="btn btn-brand">
          Book a visit
        </EnquiryButton>
        <WhatsApp className="btn btn-line hover:bg-white hover:text-brand-deep">
          WhatsApp us
        </WhatsApp>
      </Hero>

      <section className="bg-[linear-gradient(90deg,var(--color-sun),var(--color-cream)_30%,var(--color-sky)_65%,#9dbde0)] text-ink">
        <div className="wrap py-14 sm:py-20">
          <h2 className="h2">You choose when the day ends</h2>
          <p className="lede mt-4 max-w-2xl">
            One school, three lengths of day. The classes and the teachers are
            the same. What changes is how long your child stays.
          </p>
          <div className="mt-8">
            <DayLengths />
          </div>
        </div>
      </section>

      <Section
        title={
          <>
            Three ways to <Lit>be at school</Lit>
          </>
        }
        more={{ href: "/guides/day-school-or-boarding", name: "Which one suits us?" }}
      >
        <ul className="grid gap-5 lg:grid-cols-3">
          {WAYS.map((w) => (
            <li
              key={w.name}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-sky sm:flex-row lg:flex-col"
            >
              <div className="relative aspect-[3/2] overflow-hidden sm:aspect-auto sm:w-2/5 lg:aspect-[3/2] lg:w-full">
                <Image
                  src={`/photos/${w.photo}.webp`}
                  alt={w.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 40vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-bold">
                  <Link href={w.href} className="after:absolute after:inset-0">
                    {w.name}
                  </Link>
                </h3>
                <p className="mt-1 font-semibold text-brand-deep">{w.hours}</p>
                <ul className="marks mt-4 grid gap-2">
                  {w.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="class"
        tone="cream"
        title={
          <>
            Find your <Lit>child’s class</Lit>
          </>
        }
        text="Put in a date of birth, and see where your child would start."
        more={{ href: "/academics", name: "What each stage learns" }}
      >
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <ClassFinder />
          </div>
          <ol className="divide-y divide-[#e8dcb8] border-y border-[#e8dcb8]">
            {STAGES.map((s) => (
              <li key={s.name} className="py-5">
                <h3 className="flex flex-wrap items-baseline justify-between gap-x-4 text-xl font-bold">
                  {s.name}
                  <span className="text-base font-medium text-brand-deep">
                    {s.classes}
                  </span>
                </h3>
                <p className="mt-1.5 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section
        title={
          <>
            Where <Lit>their day</Lit> happens
          </>
        }
        text="Red brick, big trees and a lot of green, behind one yellow gate."
        more={{ href: "/campus", name: "Walk round the campus" }}
      >
        <ul className="grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] sm:gap-4 md:grid-cols-6">
          {TILES.map(([href, photo, label, alt, span]) => (
            <li
              key={photo}
              className={`group relative overflow-hidden rounded-2xl ${span}`}
            >
              <Image
                src={`/photos/${photo}.webp`}
                alt={alt}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <Link
                href={href}
                className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 to-transparent to-55% p-4 text-base font-semibold leading-tight text-white sm:p-5 sm:text-lg"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="sky"
        title={
          <>
            Led by people <Lit>you can meet</Lit>
          </>
        }
      >
        <Chairman />
      </Section>

      <Section
        title={
          <>
            Parents, <Lit>in their own words</Lit>
          </>
        }
        text="Parents talk about the school, most of them in Hindi. Under each film is what they say, in short."
      >
        <Parents />
      </Section>

      <Section
        tone="sky"
        title={
          <>
            This school is nothing <Lit>without them</Lit>
          </>
        }
      >
        <Framed />
      </Section>

      <section className="bg-cream">
        <div className="wrap grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
          <Photo
            name="/photo-1581093458791-9f3c3900df4b.webp"
            alt="Sanskriti Bana with her silver medal and teachers at the school’s felicitation"
            ratio="aspect-[16/10]"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div>
            <h2 className="h2">Silver at the Asian Championship</h2>
            <p className="lede mt-4">
              Our student Sanskriti Bana won team silver in the 10 metre air
              pistol event at the 15th Asian Shooting Championship in South
              Korea.
            </p>
            <div className="mt-4">
              <More href="/achievements">See more achievements</More>
            </div>
          </div>
        </div>
      </section>

      <Section
        title={
          <>
            Questions <Lit>parents ask</Lit>
          </>
        }
        more={{ href: "/faq", name: "All the questions" }}
      >
        <Faqs items={FAQS} />
      </Section>

      <section id="enquire" className="bg-mist">
        <div className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="h2">
              Come and <Lit>see for yourself</Lit>
            </h2>
            <p className="lede mt-4">
              {VISIT_HOURS}. Then admission for {SCHOOL.session} takes four
              steps.
            </p>
            <ol className="mt-8 grid gap-7">
              {ADMISSION_STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span
                    aria-hidden
                    className="grid size-12 place-items-center rounded-full bg-sun text-xl font-bold text-ink"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{s.title}</h3>
                    <p className="mt-1 leading-relaxed">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="self-start rounded-2xl bg-white p-6 sm:p-9">
            <h2 className="text-2xl font-bold">Book a campus visit</h2>
            <p className="mb-6 mt-2">
              Pick a day and an hour. The office will call to confirm.
            </p>
            <EnquiryForm kind="visit" source="book-visit-modal" />
          </div>
        </div>
      </section>
    </>
  );
}
