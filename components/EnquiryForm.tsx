"use client";

import { useId, useState } from "react";
import { pushLeadToUniOs, type SendResult } from "@/lib/crm";
import { CLASSES, PROGRAMMES, SCHOOL } from "@/lib/school";

export type EnquiryKind = "apply" | "visit" | "fees";

const COPY: Record<EnquiryKind, { button: string; done: string }> = {
  apply: {
    button: "Send my enquiry",
    done: "Your enquiry has reached the admissions office. They will call you on",
  },
  visit: {
    button: "Ask for this visit",
    done: "Your visit request has reached the admissions office. They will confirm the time on",
  },
  fees: {
    button: "Get the fee sheet",
    done: "Your fee sheet is ready below. If you have a question, the admissions office can call you on",
  },
};

/** Today at the school, as YYYY-MM-DD. */
const today = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

export default function EnquiryForm({
  kind = "apply",
  source,
  programme = "",
}: {
  kind?: EnquiryKind;
  /** Tag that UniOS receives as `?source=`. */
  source: string;
  programme?: string;
}) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | SendResult>("idle");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [dateError, setDateError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").replace(/^(?:91|0)(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setPhoneError("Enter a 10 digit mobile number, like 98765 43210.");
      document.getElementById(`${id}-phone`)?.focus();
      return;
    }
    setPhoneError("");
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) || "").trim();
    if (kind === "visit" && get("date") < today()) {
      setDateError("Choose today or a later date.");
      document.getElementById(`${id}-date`)?.focus();
      return;
    }
    setDateError("");
    setState("sending");
    const notes = [
      kind === "visit" && "Campus visit request",
      get("date") && `Preferred date: ${get("date")}`,
      get("slot") && `Time of day: ${get("slot")}`,
      kind === "fees" && "Asked for the fee sheet",
      get("note"),
    ];
    setState(
      await pushLeadToUniOs({
        guardianName: get("parent"),
        studentName: get("child"),
        phone: digits,
        email: get("email"),
        course: get("class"),
        program: get("programme"),
        session: SCHOOL.session,
        message: notes.filter(Boolean).join(" | "),
        source,
      }),
    );
  }

  if (state === "sent" || state === "preview") {
    return (
      <div role="status" className="rounded-xl bg-cream p-6 text-ink">
        {state === "sent" ? (
          <>
            <p className="text-xl font-bold">Thank you</p>
            <p className="mt-2">
              {COPY[kind].done} {phone}.
            </p>
          </>
        ) : (
          <>
            <p className="text-xl font-bold">This is a preview</p>
            <p className="mt-2">
              The form works, but nothing was sent. On the live site this
              enquiry goes to the admissions office.
            </p>
          </>
        )}
        {kind === "fees" && (
          <a href="/fee.pdf" className="btn btn-brand mt-5" download>
            Download the 2026-27 fee sheet (PDF)
          </a>
        )}
        {kind !== "fees" && (
          <button
            type="button"
            className="link mt-4"
            onClick={() => setState("idle")}
          >
            Send another
          </button>
        )}
      </div>
    );
  }

  const label = "block text-sm font-semibold text-ink";
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <div className={kind === "fees" ? "sm:col-span-2" : ""}>
        <label className={label} htmlFor={`${id}-parent`}>
          Your name
        </label>
        <input
          id={`${id}-parent`}
          name="parent"
          required
          autoComplete="name"
          className="field"
        />
      </div>
      {kind !== "fees" && (
        <div>
          <label className={label} htmlFor={`${id}-child`}>
            Child’s name
          </label>
          <input
            id={`${id}-child`}
            name="child"
            required
            autoComplete="off"
            className="field"
          />
        </div>
      )}
      <div className={kind === "fees" ? "sm:col-span-2" : ""}>
        <label className={label} htmlFor={`${id}-phone`}>
          Mobile number
        </label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-invalid={phoneError ? true : undefined}
          aria-describedby={phoneError ? `${id}-phone-error` : undefined}
          className="field"
        />
        {phoneError && (
          <p
            id={`${id}-phone-error`}
            role="alert"
            className="mt-1.5 text-sm font-medium text-[#b3261e]"
          >
            {phoneError}
          </p>
        )}
      </div>
      <div className={kind === "fees" ? "sm:col-span-2" : ""}>
        <label className={label} htmlFor={`${id}-class`}>
          Class for {SCHOOL.session}
        </label>
        <select
          id={`${id}-class`}
          name="class"
          required
          defaultValue=""
          className="field"
        >
          <option value="" disabled>
            Choose a class
          </option>
          {CLASSES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      {kind === "apply" && (
        <>
          <div>
            <label className={label} htmlFor={`${id}-programme`}>
              School option
            </label>
            <select
              id={`${id}-programme`}
              name="programme"
              defaultValue={programme}
              className="field"
            >
              <option value="">Not sure yet</option>
              {PROGRAMMES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={label} htmlFor={`${id}-email`}>
              Email (optional)
            </label>
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              className="field"
            />
          </div>
        </>
      )}
      {kind === "visit" && (
        <>
          <div>
            <label className={label} htmlFor={`${id}-date`}>
              Preferred date
            </label>
            <input
              id={`${id}-date`}
              name="date"
              type="date"
              required
              onFocus={(e) => {
                e.currentTarget.min = today();
              }}
              aria-invalid={dateError ? true : undefined}
              aria-describedby={dateError ? `${id}-date-error` : undefined}
              className="field"
            />
            {dateError && (
              <p
                id={`${id}-date-error`}
                role="alert"
                className="mt-1.5 text-sm font-medium text-[#b3261e]"
              >
                {dateError}
              </p>
            )}
          </div>
          <div>
            <label className={label} htmlFor={`${id}-slot`}>
              Time of day
            </label>
            <select id={`${id}-slot`} name="slot" className="field">
              <option>Morning</option>
              <option>Afternoon</option>
            </select>
          </div>
        </>
      )}
      {kind !== "fees" && (
        <div className="sm:col-span-2">
          <label className={label} htmlFor={`${id}-note`}>
            Anything you want to ask (optional)
          </label>
          <textarea id={`${id}-note`} name="note" rows={3} className="field" />
        </div>
      )}
      {state === "failed" && (
        <p
          role="alert"
          className="rounded-lg border border-[#b3261e] p-4 text-sm text-ink sm:col-span-2"
        >
          Your enquiry did not go through. Please try again, or call{" "}
          <a className="link" href={SCHOOL.phoneHref}>
            {SCHOOL.phone}
          </a>{" "}
          or{" "}
          <a className="link" href={SCHOOL.whatsapp}>
            WhatsApp us
          </a>
          .
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="btn btn-brand disabled:opacity-60 sm:col-span-2"
      >
        {state === "sending" ? "Sending…" : COPY[kind].button}
      </button>
    </form>
  );
}
