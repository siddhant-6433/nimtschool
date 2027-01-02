import { SCHOOL, SITE_URL } from "@/lib/school";

/** Facts for search engines and AI assistants. Each is also on the page. */
export function Schema({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const ID = `${SITE_URL}/#school`;

export const SCHOOL_DATA = {
  "@type": "School",
  "@id": ID,
  name: SCHOOL.name,
  alternateName: ["NIMT School", SCHOOL.cbseName],
  description:
    "A CBSE school in Ansal’s Avantika, Ghaziabad, for Pre-Nursery to Class 12, with day school, day boarding and boarding.",
  url: SITE_URL,
  logo: `${SITE_URL}/nimt-beacon-logo.webp`,
  image: `${SITE_URL}/share/home.jpg`,
  telephone: SCHOOL.phone,
  email: SCHOOL.email,
  foundingDate: "2010-10",
  hasMap: SCHOOL.mapLink,
  identifier: [
    {
      "@type": "PropertyValue",
      name: "CBSE affiliation number",
      value: SCHOOL.affiliationNo,
    },
    {
      "@type": "PropertyValue",
      name: "CBSE school code",
      value: SCHOOL.schoolCode,
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avantika Extension Road, Ansal’s Avantika Part II",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201010",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 28.6759172, longitude: 77.4884642 },
  parentOrganization: {
    "@type": "EducationalOrganization",
    name: "NIMT Educational Institutions",
    url: "https://nimt.ac.in",
  },
  sameAs: [SCHOOL.facebook, SCHOOL.instagram, SCHOOL.youtube],
};

export function Trail({ name, path }: { name: string; path: string }) {
  return (
    <Schema
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name, item: SITE_URL + path },
        ],
      }}
    />
  );
}

export function ArticleSchema(a: {
  title: string;
  text: string;
  path: string;
  photo: string;
  date: string;
  lang?: string;
}) {
  return (
    <Schema
      data={{
        "@type": "Article",
        headline: a.title,
        description: a.text,
        image: `${SITE_URL}/photos/${a.photo}.webp`,
        mainEntityOfPage: SITE_URL + a.path,
        inLanguage: a.lang === "hi" ? "hi-IN" : "en-IN",
        datePublished: a.date,
        author: { "@type": "School", "@id": ID, name: SCHOOL.name },
        publisher: { "@type": "School", "@id": ID, name: SCHOOL.name },
      }}
    />
  );
}

export function FaqSchema({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Schema
      data={{
        "@type": "FAQPage",
        mainEntity: items.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }}
    />
  );
}
