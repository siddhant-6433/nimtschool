"use client";

import { usePathname } from "next/navigation";
import { whatsappLink } from "@/lib/school";

/** Opens the chat with a first line that suits the page the parent is on. */
const ABOUT: Record<string, string> = {
  "/day-school": "day school",
  "/landing/day-school": "day school",
  "/day-boarding": "day boarding",
  "/full-boarding": "boarding",
  "/landing/boarding": "boarding",
  "/admissions": "admission for 2027-28",
};

export default function WhatsApp({
  children,
  text,
  className = "",
  id,
}: {
  children: React.ReactNode;
  text?: string;
  className?: string;
  id?: string;
}) {
  const about = ABOUT[usePathname()] ?? "the school";
  return (
    <a
      id={id}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      href={whatsappLink(
        text ?? `Hello NIMT Beacon School, I would like to know about ${about}.`,
      )}
    >
      {children}
    </a>
  );
}
