import type { Metadata } from "next";
import { SCHOOL } from "@/lib/school";

export const metadata: Metadata = {
  title: "CBSE mandatory public disclosure",
  description:
    "Mandatory public disclosure of NIMT Beacon School (NIMT B School, Avantika), CBSE affiliation number 2131310, school code 60589.",
  alternates: { canonical: "/mandatory-public-disclosure" },
};

/*
 * Layout follows CBSE's mandatory public disclosure format, sections A to E.
 * Put a real file in /public/disclosure and set `href` to publish it. A row with
 * no value reads "To be added": never fill one in without the paper behind it.
 */
type Row = { label: string; value?: string; href?: string };

const GENERAL: Row[] = [
  {
    label: "Name of the school",
    value: `${SCHOOL.cbseName} (known as ${SCHOOL.name})`,
  },
  { label: "Affiliation number", value: SCHOOL.affiliationNo },
  { label: "School code", value: SCHOOL.schoolCode },
  {
    label: "Complete address with PIN code",
    value:
      "Ansal Avantika Part II, near Mehroli railway station, opposite Govindpuram, Ghaziabad, Uttar Pradesh 201010",
  },
  { label: "Principal’s name and qualification" },
  { label: "School email", value: SCHOOL.email },
  { label: "Contact number", value: SCHOOL.phone },
];

const DOCUMENTS: Row[] = [
  {
    label: `Affiliation letter and recent extension of affiliation (senior secondary, ${SCHOOL.affiliationPeriod})`,
  },
  { label: "Registration certificate of the society or trust, with renewal" },
  { label: "No objection certificate from the state government" },
  { label: "Recognition certificate under the RTE Act, 2009, with renewal" },
  { label: "Building safety certificate" },
  { label: "Fire safety certificate" },
  { label: "Self certification or certificate from the DEO" },
  { label: "Water, health and sanitation certificates" },
];

const ACADEMICS: Row[] = [
  { label: "Fee structure (2026-27)", value: "View the PDF", href: "/fee.pdf" },
  { label: "Annual academic calendar" },
  { label: "School management committee (SMC)" },
  { label: "Parent teacher association (PTA) members" },
  { label: "Board results of the last three years, Class 10" },
  { label: "Board results of the last three years, Class 12" },
];

const STAFF: Row[] = [
  { label: "Principal" },
  { label: "Total number of teachers (PGT, TGT, PRT)" },
  { label: "Teacher to section ratio" },
  { label: "Special educator" },
  { label: "Counsellor and wellness teacher" },
];

const BUILDING: Row[] = [
  { label: "Total campus area, in square metres" },
  { label: "Number and size of classrooms, in square metres" },
  {
    label: "Number and size of laboratories, including computer laboratories",
  },
  { label: "Internet facility" },
  { label: "Number of girls’ toilets" },
  { label: "Number of boys’ toilets" },
  { label: "Link to the inspection video" },
];

function Table({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold">{title}</h2>
      <table className="mt-5 w-full border-collapse text-left">
        <thead className="sr-only">
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Details</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="block border-t border-line py-4 last:border-b sm:table-row">
              <th
                scope="row"
                className="block pr-6 align-top font-medium sm:table-cell sm:w-1/2 sm:py-4"
              >
                {r.label}
              </th>
              <td className="mt-1 block align-top text-ink sm:table-cell sm:py-4">
                {r.href ? (
                  <a className="link" href={r.href}>
                    {r.value}
                  </a>
                ) : r.value ? (
                  <span className="font-semibold">{r.value}</span>
                ) : (
                  <span className="text-body">To be added</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function Disclosure() {
  return (
    <div className="wrap max-w-4xl py-14 sm:py-20">
      <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        Mandatory public disclosure
      </h1>
      <p className="lede mt-5">
        Information CBSE asks every affiliated school to publish. The school is
        adding its current papers to the rows marked “To be added”. Until then
        you can ask to see any of them at the school office or by writing to{" "}
        <a className="link" href={`mailto:${SCHOOL.email}`}>
          {SCHOOL.email}
        </a>
        .
      </p>
      <Table title="A. General information" rows={GENERAL} />
      <Table title="B. Documents and information" rows={DOCUMENTS} />
      <Table title="C. Results and academics" rows={ACADEMICS} />
      <Table title="D. Staff (teaching)" rows={STAFF} />
      <Table title="E. School infrastructure" rows={BUILDING} />
    </div>
  );
}
