"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { pushLeadToUniOs, type SendResult } from "@/lib/crm";
import {
  CLASSES,
  classLabel,
  PROGRAMMES,
  SCHOOL,
  whatsappLink,
} from "@/lib/school";
import { dayName, dayProblem, firstVisitDay, slotsOn } from "@/lib/visit";

export type EnquiryKind = "apply" | "visit" | "fees" | "question";

const COPY: Record<EnquiryKind, { button: string; done: string }> = {
  apply: {
    button: "Send my enquiry",
    done: "Your enquiry has reached the admissions office. They will call you on",
  },
  visit: {
    button: "Book this visit",
    done: "Your visit request has reached the admissions office. They will confirm the time on",
  },
  fees: {
    button: "Get the fee sheet",
    done: "Your fee sheet is ready below. If you have a question, the admissions office can call you on",
  },
  question: {
    button: "Send my question",
    done: "Your question has reached the school office. They will call you on",
  },
};

export default function EnquiryForm({
  kind = "apply",
  source,
  programme = "",
  childClass = "",
}: {
  kind?: EnquiryKind;
  /** Tag that UniOS receives as `?source=`. */
  source: string;
  programme?: string;
  /** Class as UniOS spells it, when the parent has already found it. */
  childClass?: string;
}) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | SendResult>("idle");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [day, setDay] = useState("");
  const [name, setName] = useState("");
  const [chat, setChat] = useState("");
  // Set after the page loads, because the server's "today" may be a stale build.
  useEffect(() => {
    if (kind === "visit") setDay(firstVisitDay());
  }, [kind]);
  const slots = slotsOn(day);
  const dateError = dayProblem(day);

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
    // Only programs fill in the hidden box.
    if (get("website")) return setState("sent");
    if (kind === "visit" && dayProblem(day)) {
      document.getElementById(`${id}-date`)?.focus();
      return;
    }
    const cls = get("class") && classLabel(get("class"));
    setChat(
      [
        `Hello NIMT Beacon School, this is ${get("parent")}.`,
        kind === "visit"
          ? `I have asked for a visit on ${dayName(day)}, ${get("slot")}.`
          : kind === "question"
            ? `My question: ${get("note")}`
            : `I have sent an enquiry for ${SCHOOL.session} admission.`,
        cls && `Class: ${cls}.`,
      ]
        .filter(Boolean)
        .join(" "),
    );
    setName(get("parent"));
    setState("sending");
    const notes = [
      kind === "visit" && "Campus visit request",
      get("date") && `Preferred date: ${get("date")}`,
      get("slot") && `Preferred time: ${get("slot")}`,
      kind === "question" && "Question from the website",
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
            <p className="text-xl font-bold">Thank you, {name}</p>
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
          <a
            href="/fee.pdf"
            className="btn btn-brand mt-5"
            download="NIMT Beacon School fees 2027-28.pdf"
          >
            Download the 2027-28 fee sheet (PDF)
          </a>
        )}
        {kind !== "fees" && (
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              className="btn btn-brand"
              href={whatsappLink(chat)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Tell us on WhatsApp too
            </a>
            <button
              type="button"
              className="link min-h-11"
              onClick={() => setState("idle")}
            >
              Send another
            </button>
          </div>
        )}
      </div>
    );
  }

  const label = "block text-sm font-semibold text-ink";
  const short = kind === "fees" || kind === "question";
  return (
    <form onSubmit={submit} className="relative grid gap-4 sm:grid-cols-2">
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className={short ? "sm:col-span-2" : ""}>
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
      {!short && (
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
      <div className={short ? "sm:col-span-2" : ""}>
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
      <div className={short ? "sm:col-span-2" : ""}>
        <label className={label} htmlFor={`${id}-class`}>
          Class for {SCHOOL.session}
        </label>
        <select
          id={`${id}-class`}
          name="class"
          required={kind !== "question"}
          defaultValue={childClass}
          className="field"
        >
          <option value="" disabled={kind !== "question"}>
            {kind === "question" ? "Not about a class" : "Choose a class"}
          </option>
          {CLASSES.map((c) => (
            <option key={c} value={c}>
              {classLabel(c)}
            </option>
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
              Day
            </label>
            <input
              id={`${id}-date`}
              name="date"
              type="date"
              required
              value={day}
              onChange={(e) => setDay(e.target.value)}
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
              Time
            </label>
            <select
              id={`${id}-slot`}
              name="slot"
              required
              disabled={!slots.length}
              className="field disabled:opacity-60"
            >
              {slots.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </>
      )}
      {kind !== "fees" && (
        <div className="sm:col-span-2">
          <label className={label} htmlFor={`${id}-note`}>
            {kind === "question"
              ? "Your question"
              : "Anything you want to ask (optional)"}
          </label>
          <textarea
            id={`${id}-note`}
            name="note"
            rows={3}
            required={kind === "question"}
            className="field"
          />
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
      <p className="text-sm sm:col-span-2">
        By sending this, you agree that the school office may call or WhatsApp
        you about it. See our{" "}
        <Link className="link" href="/privacy" target="_blank">
          privacy notice
        </Link>
        .
      </p>
    </form>
  );
}
