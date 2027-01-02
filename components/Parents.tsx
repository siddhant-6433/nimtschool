"use client";

import Image from "next/image";
import { useState } from "react";
import { Clip } from "@/components/ui";

// `says` is a short English account of what each parent says, taken from the
// recording. Films with a `youtube` id are on the school's own channel; the
// player is only loaded when someone presses play.
const PARENTS: {
  n: number;
  who: string;
  when: string;
  says: string;
  youtube?: string;
}[] = [
  {
    n: 4,
    who: "Anvesha’s parent",
    when: "Kindergarten result day",
    says: "Says it feels just like home, with fun as well as studies.",
    youtube: "TFfGgSxbn3o",
  },
  {
    n: 1,
    who: "Vivan’s parent",
    when: "Class 5",
    says: "Likes getting updates on the day’s work as it happens.",
  },
  {
    n: 5,
    who: "Aashi’s parent",
    when: "Class 6",
    says: "Has seen writing and understanding improve in two years here.",
    youtube: "WvbGo6NR310",
  },
  {
    n: 6,
    who: "A new parent",
    when: "Three months after joining",
    says: "Sees confidence building, only three months in.",
    youtube: "P0KDPf568Q0",
  },
  {
    n: 3,
    who: "Vani’s parent",
    when: "Class 5",
    says: "Has both children here and is fully satisfied with the teachers.",
  },
  {
    n: 7,
    who: "Two parents",
    when: "Result day",
    says: "One has seen reading come a long way. Both praise the teachers.",
    youtube: "YF8dHsPhJgA",
  },
  {
    n: 2,
    who: "Kavyansh’s parent",
    when: "Class 11",
    says: "Sees more confidence, and more progress than in Class 10.",
  },
  {
    n: 8,
    who: "Santosh, a parent",
    when: "Joined partway through the year",
    says: "Worried about catching up. It took two to three months.",
    youtube: "u--IwQItk8A",
  },
];

function Film({ id, poster, label }: { id: string; poster: string; label: string }) {
  const [on, setOn] = useState(false);
  if (on)
    return (
      <iframe
        className="aspect-[9/16] w-full rounded-xl bg-ink"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
        title={label}
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  return (
    <button
      type="button"
      onClick={() => setOn(true)}
      aria-label={`Play: ${label}`}
      className="group relative block aspect-[9/16] w-full overflow-hidden rounded-xl bg-ink"
    >
      <Image
        src={poster}
        alt=""
        fill
        sizes="(min-width: 640px) 272px, 70vw"
        className="object-cover"
      />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid size-16 place-items-center rounded-full bg-brand text-white shadow-lg transition-transform group-hover:scale-105">
          <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor" aria-hidden>
            <path d="M7 4.5v15l12-7.5z" />
          </svg>
        </span>
      </span>
    </button>
  );
}

export default function Parents() {
  return (
    <ul
      tabIndex={0}
      aria-label="Films of parents. Scroll sideways to see them all."
      className="-mx-5 flex snap-x scroll-px-5 gap-5 overflow-x-auto px-5 pb-5 sm:mx-0 sm:scroll-px-0 sm:px-0"
    >
      {PARENTS.map((p) => {
        const label = `${p.who}, ${p.when}, talks about the school`;
        const poster = `/clips/parent-${p.n}.jpg`;
        return (
          <li key={p.n} className="w-[70vw] max-w-68 shrink-0 snap-start">
            {p.youtube ? (
              <Film id={p.youtube} poster={poster} label={label} />
            ) : (
              <Clip
                name={`parent-${p.n}`}
                poster={poster}
                label={label}
                className="aspect-[9/16]"
              />
            )}
            <p className="mt-3 leading-snug">
              <span className="font-semibold text-ink">{p.who}</span>
              <br />
              <span className="text-sm">{p.when}</span>
            </p>
            <p className="mt-2 leading-snug text-ink">{p.says}</p>
          </li>
        );
      })}
    </ul>
  );
}
