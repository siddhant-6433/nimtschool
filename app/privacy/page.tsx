import type { Metadata } from "next";
import { SCHOOL } from "@/lib/school";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What NIMT Beacon School does with the details you give us on this website.",
  alternates: { canonical: "/privacy" },
};

const PARTS: [string, string[]][] = [
  [
    "What we collect",
    [
      "When you fill in a form we keep what you type: your name, your mobile number, and anything else you add, such as your child’s name and class, an email address, a visit time or a question.",
      "We also note which page you used and, if you came from an advertisement or another website, which one. Please do not send Aadhaar numbers or health details through the website.",
    ],
  ],
  [
    "What we use it for",
    [
      "To answer you, arrange visits, send the fee sheet and talk to you about admission. We may call you or message you on WhatsApp for this.",
    ],
  ],
  [
    "Who sees it",
    [
      "The school’s admissions team, using the admissions system run by NIMT Educational Institutions, the group this school belongs to. The companies that host that system and this website handle the details for us. We do not sell them.",
    ],
  ],
  [
    "Cookies",
    [
      "This website uses tools from Google that count visits and show which advertisements bring people here. They can set cookies. You can block or clear cookies in your browser and the website will still work.",
      "Some films of parents play from YouTube. YouTube is only loaded when you press play, and it can then set its own cookies.",
    ],
  ],
  [
    "Children",
    [
      "The forms are for parents and guardians. Children should not fill them in.",
    ],
  ],
];

export default function Privacy() {
  return (
    <div className="wrap max-w-4xl py-14 sm:py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Privacy</h1>
      <p className="lede mt-5">
        What we do with the details you give us on this website.
      </p>
      {PARTS.map(([title, text]) => (
        <section key={title} className="mt-10">
          <h2 className="text-2xl font-bold">{title}</h2>
          {text.map((t) => (
            <p key={t} className="mt-3 text-lg leading-relaxed">
              {t}
            </p>
          ))}
        </section>
      ))}
      <section className="mt-10">
        <h2 className="text-2xl font-bold">
          Seeing, correcting or removing your details
        </h2>
        <p className="mt-3 text-lg leading-relaxed">
          Write to{" "}
          <a className="link" href={`mailto:${SCHOOL.email}`}>
            {SCHOOL.email}
          </a>{" "}
          or call {SCHOOL.phone}. Tell us the number you used and whether you
          want to see your details, correct them, remove them or stop our calls.
        </p>
      </section>
    </div>
  );
}
