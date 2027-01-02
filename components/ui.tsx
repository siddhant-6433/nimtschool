import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EnquiryButton } from "@/components/Enquiry";
import { Trail } from "@/components/Schema";
import WhatsApp from "@/components/WhatsApp";
import { SCHOOL } from "@/lib/school";

/** The beam from the school's logo, laid behind the words that matter. */
export function Lit({ children }: { children: React.ReactNode }) {
  return <span className="lit">{children}</span>;
}

/** Pale blue page top with the photo beside it and the beam between them. */
export function Hero({
  title,
  text,
  photo,
  alt,
  big = false,
  path,
  children,
}: {
  title: string;
  text: string;
  photo: string;
  alt: string;
  big?: boolean;
  /** The page's own address, for the trail search engines show. */
  path?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-sky text-ink">
      {path && <Trail name={title} path={path} />}
      <div className="relative lg:absolute lg:inset-y-0 lg:left-[46%] lg:right-0">
        <div className="beam absolute inset-0 translate-y-6 lg:-left-[14%] lg:translate-y-0" aria-hidden />
        <div
          className={`hero-photo relative ${big ? "h-72 sm:h-96" : "h-56 sm:h-80"} lg:h-full`}
        >
          <Image
            src={`/photos/${photo}.webp`}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div
        className={`wrap relative pb-14 pt-10 ${big ? "lg:py-28" : "lg:py-20"}`}
      >
        <div className="lg:max-w-[46%] lg:pr-10">
          <h1
            className={`font-bold leading-[1.08] tracking-tight ${big ? "text-[2.6rem] sm:text-6xl xl:text-7xl" : "text-4xl sm:text-5xl"}`}
          >
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">{text}</p>
          {children && (
            <div className="mt-8 flex flex-wrap gap-3">{children}</div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Section({
  title,
  text,
  id,
  tone = "white",
  more,
  children,
}: {
  title?: React.ReactNode;
  text?: string;
  id?: string;
  tone?: "white" | "cream" | "sky";
  /** A link to the full page, beside the heading. */
  more?: { href: string; name: string };
  children: React.ReactNode;
}) {
  const tones = { white: "", cream: "bg-cream", sky: "bg-mist" };
  return (
    <section id={id} className={tones[tone]}>
      <div className="wrap py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div className="max-w-2xl">
            {title && <h2 className="h2">{title}</h2>}
            {text && <p className="lede mt-4">{text}</p>}
          </div>
          {more && <More href={more.href}>{more.name}</More>}
        </div>
        <div className={title ? "mt-9" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function More({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-2 font-semibold text-brand-deep underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight
        aria-hidden
        className="size-5 transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}

/** Short points side by side, each under its own heading. */
export function Points({
  items,
  tone = "bg-white",
}: {
  items: { title: string; text: string }[];
  tone?: string;
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <li key={p.title} className={`rounded-2xl p-7 ${tone}`}>
          <h3 className="text-xl font-bold">{p.title}</h3>
          <p className="mt-2 leading-relaxed">{p.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Photo({
  name,
  alt,
  caption,
  className = "",
  ratio = "aspect-[4/3]",
  sizes = "(min-width: 768px) 33vw, 100vw",
}: {
  name: string;
  alt: string;
  caption?: string;
  className?: string;
  ratio?: string;
  sizes?: string;
}) {
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden rounded-xl ${ratio}`}>
        <Image
          src={name.includes("/") ? name : `/photos/${name}.webp`}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-[0.95rem]">{caption}</figcaption>
      )}
    </figure>
  );
}

export function Clip({
  name,
  poster,
  label,
  className = "",
}: {
  name: string;
  poster: string;
  label: string;
  className?: string;
}) {
  return (
    <video
      controls
      playsInline
      preload="none"
      poster={poster}
      aria-label={label}
      className={`w-full rounded-xl bg-ink object-cover ${className}`}
    >
      <source src={`/clips/${name}.mp4`} type="video/mp4" />
    </video>
  );
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="max-w-3xl divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              aria-hidden
              className="h-2.5 w-3.5 shrink-0 rotate-180 bg-brand transition-transform [clip-path:polygon(50%_0,100%_100%,0_100%)] group-open:rotate-0"
            />
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The closing invitation on every inner page. */
export function Invite({
  title = "Come and see the school",
  programme,
}: {
  title?: string;
  programme?: string;
}) {
  return (
    <section className="on-blue bg-brand text-white">
      <div className="wrap flex flex-col gap-7 py-14 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="mt-3 max-w-xl text-lg">
            Admissions are open for {SCHOOL.session}. Pick a day and an hour,
            bring your child and ask us anything.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <EnquiryButton kind="visit" className="btn btn-sun">
            Book a visit
          </EnquiryButton>
          <EnquiryButton
            kind="apply"
            programme={programme}
            className="btn btn-line hover:bg-white hover:text-brand-deep"
          >
            Apply now
          </EnquiryButton>
          <WhatsApp className="btn btn-line hover:bg-white hover:text-brand-deep">
            WhatsApp us
          </WhatsApp>
        </div>
      </div>
    </section>
  );
}
