import { CLASSES } from "@/lib/school";

/**
 * Usual ages for a class, counted on 31 July 2027 as the school's application
 * form counts them. They guide parents; the office settles each child's class.
 */
export const AGE_DATE = "31 July 2027";
const ON = { year: 2027, month: 7, day: 31 };

export const AGES: [string, string][] = [
  ["Pre-Nursery", "2½ to 3"],
  ["Nursery", "3"],
  ["KG", "4 and 5"],
  ...CLASSES.slice(3).map((c, i): [string, string] => [c, String(i + 6)]),
];

/** Age in months on the counting date, for a date of birth as YYYY-MM-DD. */
export function monthsOld(born: string): number {
  const [y, m, d] = born.split("-").map(Number);
  return (ON.year - y) * 12 + (ON.month - m) - (d > ON.day ? 1 : 0);
}

/** The class a child would usually join, or whether they are too young or old. */
export function classFor(born: string): string | "young" | "old" {
  const months = monthsOld(born);
  if (months < 30) return "young";
  const years = Math.floor(months / 12);
  if (years < 3) return "Pre-Nursery";
  if (years === 3) return "Nursery";
  if (years < 6) return "KG";
  return CLASSES[years - 3] ?? "old";
}
