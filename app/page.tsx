import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryButton } from "@/components/Enquiry";
import EnquiryForm from "@/components/EnquiryForm";
import { Clip, Faqs, Hero, Photo, Section } from "@/components/ui";
import { ADMISSION_STEPS, SCHOOL, STAGES } from "@/lib/school";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const OPTIONS = [
  {
    name: "Day school",
    href: "/day-school",
    line: "Classes in the day, home in the afternoon.",
    list: ["Pre-Nursery to Class 12", "School transport available"],
  },
  {
    name: "Day boarding",
    href: "/day-boarding",
    line: "Stay on after lessons and go home with the day’s work done.",
    list: ["Until 5 PM, with lunch included", "Supervised study and games"],
  },
  {
    name: "Boarding",
    href: "/full-boarding",
    line: "Live in the hostel, with a steady routine and friends close by.",
    list: ["Meals, study and sport every day", "AC and non-AC rooms"],
  },
];

const FAQS = [
  {
    q: "Which classes can my child join?",
    a: "The school runs from Pre-Nursery to Class 12. Seats differ from class to class, so ask the admissions office about yours.",
  },
  {
    q: "Which board does the school follow?",
    a: `The Central Board of Secondary Education (CBSE). The school’s affiliation number is ${SCHOOL.affiliationNo}, and it is affiliated up to Class 12.`,
  },
  {
    q: "How do I get the fees?",
    a: "Ask for the fee sheet at the bottom of any page and it opens straight away. It lists school, transport, day boarding and boarding fees.",
  },
  {
    q: "Is there a school bus?",
    a: "Yes. Transport fees depend on how far you live from the school. Ask the office whether a route passes your home.",
  },
  {
    q: "Where is the school?",
    a: `${SCHOOL.address}. There is a map on the contact page.`,
  },
];

export default function Home() {
  return (
    <>
      <Hero
        big
        title="Every child, a light of their own."
        text="A CBSE school in Avantika, Ghaziabad, for Pre-Nursery to Class 12. Come for the day, stay on after lessons, or live with us."
        photo="playground"
        alt="Blue and yellow slides on the school lawn in front of the red brick building"
      >
        <EnquiryButton kind="apply" className="btn btn-sun">
          Apply for {SCHOOL.session}
        </EnquiryButton>
        <EnquiryButton
          kind="visit"
          className="btn btn-line hover:bg-white hover:text-brand"
        >
          Book a visit
        </EnquiryButton>
      </Hero>

      <Section
        title="Three ways to be at school"
        text="The classes and the teachers are the same. What changes is how long your child stays."
      >
        <div className="grid gap-px overflow-hidden rounded-2xl bg-line lg:grid-cols-3">
          {OPTIONS.map((o) => (
            <div key={o.name} className="flex flex-col bg-cream p-7 sm:p-9">
              <h3 className="text-2xl font-bold">{o.name}</h3>
              <p className="mt-3 text-lg leading-snug">{o.line}</p>
              <ul className="marks mb-7 mt-5 grid gap-2.5">
                {o.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <Link href={o.href} className="link mt-auto">
                See {o.name.toLowerCase()}
              </Link>
            </div>
          ))}
        </div>
      </Section>

      <section>
        <div className="wrap pb-14 sm:pb-20">
          <div className="grid gap-4 lg:grid-cols-12">
            <Photo
              name="campus-view"
              alt="The school lawn, trees and red brick building seen from above"
              className="lg:col-span-7"
              ratio="aspect-[4/3] lg:aspect-auto lg:h-[34rem]"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
            <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:pl-6">
              <div>
                <h2 className="h2">Where their day happens</h2>
                <p className="lede mt-4">
                  Classrooms, laboratories and a library look out on lawns and a
                  playground, behind one yellow gate.
                </p>
                <Link href="/campus" className="link mt-5 inline-block">
                  Walk round the campus
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Photo
                  name="chemistry-lab"
                  alt="Bottles and beakers on a bench in the chemistry laboratory"
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  caption="Chemistry laboratory"
                />
                <Photo
                  name="library"
                  alt="A long reading table with shelves of books behind it"
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  caption="Library"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section tone="cream" title="From first words to board exams">
        <Photo
          name="craft-table"
          alt="Primary students and their teachers around a table of handmade crafts"
          className="mb-10 lg:mb-0 lg:mr-14 lg:float-left lg:w-[42%]"
          ratio="aspect-[5/4]"
          sizes="(min-width: 1024px) 40vw, 100vw"
          caption="Primary students with the crafts they made"
        />
        <ol className="divide-y divide-[#e4d8c4] border-y border-[#e4d8c4] lg:overflow-hidden">
          {STAGES.map((s) => (
            <li
              key={s.name}
              className="grid gap-2 py-6"
            >
              <div>
                <h3 className="text-xl font-bold">{s.name}</h3>
                <p className="font-medium text-brand">{s.classes}</p>
              </div>
              <p className="max-w-2xl leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/academics" className="link mt-7 inline-block">
          More about academics
        </Link>
      </Section>

      <Section
        title="Parents, in their own words"
        text="Three families spoke to us on camera. Press play to hear them."
      >
        <div className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 md:grid-cols-3">
          {[
            ["1", "Vivan’s parent", "Class 5"],
            ["2", "Kavyansh’s parent", "Class 11"],
            ["3", "Vani’s parent", "Class 5"],
          ].map(([n, who, cls]) => (
            <figure key={n}>
              <Clip
                name={`parent-${n}`}
                poster={`/clips/parent-${n}.jpg`}
                label={`${who}, ${cls}, talks about the school`}
                className="aspect-[4/5]"
              />
              <figcaption className="mt-3">
                <span className="font-semibold text-ink">{who}</span>, {cls}
              </figcaption>
            </figure>
          ))}
        </div>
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
            <Link href="/achievements" className="link mt-5 inline-block">
              See more achievements
            </Link>
          </div>
        </div>
      </section>

      <section id="enquire">
        <div className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="h2">How admission works</h2>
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
          <div className="self-start rounded-2xl border border-line p-6 sm:p-9">
            <h2 className="text-2xl font-bold">
              Ask about {SCHOOL.session} admission
            </h2>
            <p className="mb-6 mt-2">
              Send this and the admissions office will call you. You can also
              call{" "}
              <a className="link" href={SCHOOL.phoneHref}>
                {SCHOOL.phone}
              </a>
              .
            </p>
            <EnquiryForm source="inquiry-form" />
          </div>
        </div>
      </section>

      <Section tone="cream" title="Questions parents ask">
        <Faqs items={FAQS} />
      </Section>
    </>
  );
}
