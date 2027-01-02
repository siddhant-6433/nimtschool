"use client";

import { useId, useState } from "react";
import { EnquiryButton } from "@/components/Enquiry";
import WhatsApp from "@/components/WhatsApp";
import { AGE_DATE, classFor, monthsOld } from "@/lib/ages";
import { classLabel, SCHOOL } from "@/lib/school";

/** A date of birth in, the usual class out, and a visit form with it filled in. */
export default function ClassFinder() {
  const id = useId();
  const [born, setBorn] = useState("");
  const found = born ? classFor(born) : "";
  const years = born ? Math.floor(monthsOld(born) / 12) : 0;
  const label = found && classLabel(found);

  return (
    <div className="on-blue rounded-2xl bg-brand p-6 text-white sm:p-9">
      <label htmlFor={id} className="block text-2xl font-bold">
        When was your child born?
      </label>
      <input
        id={id}
        type="date"
        min="2006-01-01"
        max="2026-12-31"
        value={born}
        onChange={(e) => setBorn(e.target.value)}
        className="field max-w-xs"
      />
      <p className="mt-2 text-sm text-white/90">
        The date stays on your phone or computer. We do not save it.
      </p>
      <div aria-live="polite" className="mt-6 empty:hidden">
        {found === "young" && (
          <p className="text-lg">
            Pre-Nursery starts at two and a half. Your child will be ready the
            year after, and you are welcome to visit before then.
          </p>
        )}
        {found === "old" && (
          <p className="text-lg">
            The school goes up to Class 12, which students usually join at 17.
            Call {SCHOOL.phone} and we will help.
          </p>
        )}
        {found && found !== "young" && found !== "old" && (
          <>
            <p className="text-lg">In {SCHOOL.session} your child would join</p>
            <p className="text-5xl font-bold text-sun">{label}</p>
            <p className="mt-2">
              Aged {years === 2 ? "two and a half" : years} on {AGE_DATE}. We
              settle the class with you when we meet.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <EnquiryButton
                kind="visit"
                childClass={found}
                className="btn btn-sun"
              >
                Book a visit
              </EnquiryButton>
              <WhatsApp
                text={`Hello NIMT Beacon School, my child would join ${label} in ${SCHOOL.session}. I would like to know more.`}
                className="btn btn-line hover:bg-white hover:text-brand-deep"
              >
                Ask on WhatsApp
              </WhatsApp>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
