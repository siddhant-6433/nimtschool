import Image from "next/image";
import { EnquiryButton } from "@/components/Enquiry";
import { SCHOOL } from "@/lib/school";

/** Blue page top with the photo beside it and the beam between them. */
export function Hero({
  title,
  text,
  photo,
  alt,
  big = false,
  children,
}: {
  title: string;
  text: string;
  photo: string;
  alt: string;
  big?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="on-blue relative isolate overflow-hidden bg-brand text-white">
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
  children,
}: {
  title?: string;
  text?: string;
  id?: string;
  tone?: "white" | "cream";
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={tone === "cream" ? "bg-cream" : ""}>
      <div className="wrap py-14 sm:py-20">
        {title && <h2 className="h2 max-w-2xl">{title}</h2>}
        {text && <p className="lede mt-4 max-w-2xl">{text}</p>}
        <div className={title ? "mt-9" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function Photo({
  name,
  alt,
  caption,
  className = "",
  ratio = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 33vw, 100vw",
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
            Admissions are open for {SCHOOL.session}. Bring your child, walk
            round and ask us anything.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <EnquiryButton kind="visit" className="btn btn-sun">
            Book a visit
          </EnquiryButton>
          <EnquiryButton
            kind="apply"
            programme={programme}
            className="btn btn-line hover:bg-white hover:text-brand"
          >
            Apply now
          </EnquiryButton>
        </div>
      </div>
    </section>
  );
}
