import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { Hero } from "@/components/ui";
import { SCHOOL } from "@/lib/school";
import { VISIT_HOURS } from "@/lib/visit";

export const metadata: Metadata = {
  title: "Contact and directions",
  description:
    "Call, WhatsApp, email or visit NIMT Beacon School in Avantika, Ghaziabad. Map, address and visit request form.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <Hero
        path="/contact"
        title="Contact us"
        text="Call or WhatsApp the admissions office, or tell us when you would like to visit."
        photo="lobby"
        alt="Sofas and light patterns on the wall in the school lobby"
      >
        <a href={SCHOOL.phoneHref} className="btn btn-brand">
          Call {SCHOOL.phone}
        </a>
        <a
          href={SCHOOL.whatsapp}
          className="btn btn-line hover:bg-white hover:text-brand-deep"
        >
          WhatsApp
        </a>
      </Hero>
      <section>
        <div className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="h2">Find the school</h2>
            <address className="lede mt-4 max-w-md not-italic">
              {SCHOOL.address}
              <br />
              {SCHOOL.landmark}
            </address>
            <p className="lede mt-3">Visits: {VISIT_HOURS}.</p>
            <p className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
              <a className="link" href={SCHOOL.mapLink}>
                Open in Google Maps
              </a>
              <a className="link" href={`mailto:${SCHOOL.email}`}>
                {SCHOOL.email}
              </a>
            </p>
            <iframe
              title="Map showing NIMT School, Avantika, Ghaziabad"
              src={SCHOOL.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-8 h-96 w-full rounded-xl border border-line"
            />
          </div>
          <div className="self-start rounded-2xl border border-line p-6 sm:p-9">
            <h2 className="text-2xl font-bold">Book a visit</h2>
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
