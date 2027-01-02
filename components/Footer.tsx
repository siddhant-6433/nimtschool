import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { EnquiryButton } from "@/components/Enquiry";
import WhatsApp from "@/components/WhatsApp";
import { NAV, SCHOOL } from "@/lib/school";

const row = "inline-flex min-h-9 items-center text-left hover:underline";

export default function Footer() {
  return (
    <>
      <footer id="mega-footer" className="on-blue bg-ink pb-28 text-white lg:pb-12">
        <div className="wrap grid gap-10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Image
              src="/photos/logo-white.webp"
              alt={SCHOOL.name}
              width={324}
              height={273}
              className="h-20 w-auto"
            />
            <address className="mt-6 max-w-sm not-italic leading-relaxed">
              {SCHOOL.address}
              <br />
              {SCHOOL.landmark}
            </address>
            <p className="mt-4 grid justify-items-start">
              <a className={row} href={SCHOOL.phoneHref}>
                {SCHOOL.phone}
              </a>
              <WhatsApp className={row}>WhatsApp the admissions office</WhatsApp>
              <a className={row} href={`mailto:${SCHOOL.email}`}>
                {SCHOOL.email}
              </a>
            </p>
          </div>

          {NAV.filter((n) => "items" in n).map(
            (n) =>
              "items" in n && (
                <div key={n.name}>
                  <p className="font-semibold text-sun">{n.name}</p>
                  <ul className="mt-3 grid gap-0.5">
                    {n.items.map((i) => (
                      <li key={i.href}>
                        <Link className={row} href={i.href}>
                          {i.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ),
          )}
        </div>

        <div className="wrap mt-10">
          <ul className="flex flex-wrap gap-x-7 gap-y-1 border-t border-white/20 pt-6">
            <li>
              <Link className={row} href="/mandatory-public-disclosure">
                CBSE mandatory public disclosure
              </Link>
            </li>
            <li>
              <Link className={row} href="/admissions">
                Admissions
              </Link>
            </li>
            <li>
              <EnquiryButton kind="fees" className={row}>
                Fee sheet
              </EnquiryButton>
            </li>
            <li>
              <Link className={row} href="/privacy">
                Privacy
              </Link>
            </li>
            <li>
              <a className={row} href={SCHOOL.facebook}>
                Facebook
              </a>
            </li>
            <li>
              <a className={row} href={SCHOOL.instagram}>
                Instagram
              </a>
            </li>
            <li>
              <a className={row} href={SCHOOL.youtube}>
                YouTube
              </a>
            </li>
          </ul>
          <p className="mt-5 text-sm text-white/80">
            Affiliated to CBSE, affiliation number {SCHOOL.affiliationNo}. ©{" "}
            {new Date().getFullYear()} {SCHOOL.name}.
          </p>
        </div>
      </footer>

      {/* Always within reach on a phone. */}
      <div
        id="floating-actions-dock"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-line bg-white text-center font-semibold text-ink lg:hidden"
      >
        <a
          id="floating-call"
          href={SCHOOL.phoneHref}
          className="grid min-h-14 place-items-center"
        >
          Call
        </a>
        <WhatsApp
          id="floating-whatsapp"
          className="grid min-h-14 place-items-center border-x border-line"
        >
          WhatsApp
        </WhatsApp>
        <EnquiryButton kind="visit" className="min-h-14 text-brand-deep">
          Book a visit
        </EnquiryButton>
      </div>
      <WhatsApp
        id="floating-whatsapp-desktop"
        className="fixed bottom-6 right-6 z-30 hidden min-h-12 items-center gap-2 rounded-full bg-[#0b7a43] px-5 font-semibold text-white shadow-lg hover:bg-[#086236] lg:flex"
      >
        <MessageCircle aria-hidden className="size-5" />
        WhatsApp
      </WhatsApp>
    </>
  );
}
