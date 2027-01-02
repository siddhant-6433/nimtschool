"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import EnquiryForm, { type EnquiryKind } from "@/components/EnquiryForm";
import { SCHOOL } from "@/lib/school";
import { VISIT_HOURS } from "@/lib/visit";

type Request = { kind: EnquiryKind; programme?: string; childClass?: string };

const Ctx = createContext<(r: Request) => void>(() => {});

const HEAD: Record<EnquiryKind, { title: string; text: string; source: string }> =
  {
    apply: {
      title: `Apply for ${SCHOOL.session}`,
      text: "Tell us about your child and the admissions office will call you.",
      source: "apply-now-modal",
    },
    visit: {
      title: "Book a campus visit",
      text: `${VISIT_HOURS}. Pick a day and an hour, and the office will call to confirm.`,
      source: "book-visit-modal",
    },
    fees: {
      title: "Get the fee sheet",
      text: "The 2026-27 sheet lists school, transport, day boarding and boarding fees. Ask the office for any change in 2027-28.",
      source: "footer-fee-download",
    },
    question: {
      title: "Ask a question",
      text: "Write it here and the school office will call you with the answer.",
      source: "question-form",
    },
  };

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [req, setReq] = useState<Request | null>(null);
  const open = useCallback((r: Request) => setReq(r), []);

  useEffect(() => {
    if (req && !ref.current?.open) ref.current?.showModal();
    document.documentElement.style.overflow = req ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [req]);

  const head = req && HEAD[req.kind];
  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        onClose={() => setReq(null)}
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        aria-labelledby="enquiry-title"
        className="sheet m-auto max-h-[92dvh] w-[min(40rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl bg-white p-0 text-body"
      >
        {req && head && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h2 id="enquiry-title" className="text-2xl font-bold">
                {head.title}
              </h2>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                className="-mr-2 -mt-1 min-h-11 shrink-0 rounded-lg px-3 font-semibold text-brand hover:bg-cream"
              >
                Close
              </button>
            </div>
            <p className="mb-6 mt-2">{head.text}</p>
            <EnquiryForm
              kind={req.kind}
              programme={req.programme}
              childClass={req.childClass}
              source={head.source}
            />
          </div>
        )}
      </dialog>
    </Ctx.Provider>
  );
}

export function EnquiryButton({
  kind,
  programme,
  childClass,
  className = "",
  id,
  children,
}: Request & { className?: string; id?: string; children: React.ReactNode }) {
  const open = useContext(Ctx);
  return (
    <button
      type="button"
      id={id}
      className={className}
      onClick={() => open({ kind, programme, childClass })}
    >
      {children}
    </button>
  );
}
