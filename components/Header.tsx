"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { EnquiryButton } from "@/components/Enquiry";
import { NAV, SCHOOL } from "@/lib/school";

function Menu({
  name,
  items,
  path,
}: {
  name: string;
  items: readonly { name: string; href: string }[];
  path: string;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const shut = () => ref.current?.removeAttribute("open");

  useEffect(() => {
    const out = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) shut();
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ref.current?.open) {
        shut();
        ref.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("click", out);
    document.addEventListener("focusin", out);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", out);
      document.removeEventListener("focusin", out);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  const here = items.some((i) => i.href === path);
  return (
    <details ref={ref} className="group relative">
      <summary
        className={`flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-lg px-3 hover:bg-white/10 [&::-webkit-details-marker]:hidden ${here ? "underline decoration-sun decoration-[3px] underline-offset-8" : ""}`}
      >
        {name}
        <ChevronDown
          aria-hidden
          className="size-4 transition-transform group-open:rotate-180"
        />
      </summary>
      <ul className="absolute left-0 top-full z-10 mt-2 w-64 rounded-xl bg-white p-2 text-ink shadow-xl">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              onClick={shut}
              aria-current={i.href === path ? "page" : undefined}
              className="block rounded-lg px-4 py-2.5 hover:bg-cream aria-[current]:font-semibold aria-[current]:text-brand-deep"
            >
              {i.name}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  // Advertising pages keep to one thing: the form on the page.
  if (path.startsWith("/landing/"))
    return (
      <header id="site-header" className="on-blue bg-brand text-white">
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <Link href="/" aria-label={`${SCHOOL.name}, main website`}>
            <Image
              src="/photos/logo-white.webp"
              alt=""
              width={324}
              height={273}
              priority
              className="h-14 w-auto"
            />
          </Link>
          <a
            href={SCHOOL.phoneHref}
            className="grid min-h-11 place-items-center rounded-lg border-2 border-white px-4 font-semibold hover:bg-white hover:text-brand-deep"
          >
            Call {SCHOOL.phone.replace("+91 ", "")}
          </a>
        </div>
      </header>
    );

  return (
    <header
      id="site-header"
      className="on-blue sticky top-0 z-40 bg-brand text-white"
    >
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link id="navbar-logo" href="/" aria-label={`${SCHOOL.name}, home`}>
          <Image
            src="/photos/logo-white.webp"
            alt=""
            width={324}
            height={273}
            priority
            className="h-14 w-auto"
          />
        </Link>

        <nav
          id="desktop-nav"
          aria-label="Main"
          className="hidden items-center whitespace-nowrap text-[0.95rem] font-medium xl:flex"
        >
          {NAV.map((n) =>
            "items" in n ? (
              <Menu key={n.name} name={n.name} items={n.items} path={path} />
            ) : (
              <Link
                key={n.name}
                href={n.href}
                aria-current={n.href === path ? "page" : undefined}
                className="flex min-h-11 items-center rounded-lg px-3 hover:bg-white/10 aria-[current]:underline aria-[current]:decoration-sun aria-[current]:decoration-[3px] aria-[current]:underline-offset-8"
              >
                {n.name}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2 whitespace-nowrap">
          <a
            id="cta-parent-login"
            href={SCHOOL.parentLogin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center rounded-lg px-3 text-[0.95rem] font-medium hover:bg-white/10 sm:flex"
          >
            Parent login
          </a>
          <EnquiryButton
            id="cta-apply-now"
            kind="apply"
            className="min-h-11 rounded-lg bg-sun px-4 font-semibold text-ink hover:bg-white sm:px-5"
          >
            Apply now
          </EnquiryButton>
          <button
            id="mobile-menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            onClick={() => setOpen(!open)}
            className="min-h-11 rounded-lg px-3 font-semibold hover:bg-white/10 xl:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav-panel"
          aria-label="Main"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto bg-white pb-28 text-ink shadow-xl xl:hidden"
        >
          <div className="wrap grid gap-x-8 gap-y-6 py-6 sm:grid-cols-2">
            {NAV.map((n) => (
              <div key={n.name}>
                {"items" in n ? (
                  <>
                    <p className="text-sm font-semibold text-body">{n.name}</p>
                    <ul className="mt-1">
                      {n.items.map((i) => (
                        <li key={i.href}>
                          <Link
                            href={i.href}
                            className="flex min-h-11 items-center text-lg font-semibold"
                          >
                            {i.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={n.href}
                    className="flex min-h-11 items-center text-lg font-semibold"
                  >
                    {n.name}
                  </Link>
                )}
              </div>
            ))}
            <a
              href={SCHOOL.parentLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center text-lg font-semibold sm:hidden"
            >
              Parent login
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
