/** Campus visits: Monday to Saturday, by the hour, 9 AM to 5 PM in India. */
export const VISIT_HOURS = "Monday to Saturday, 9 AM to 5 PM";

const STARTS = [9, 10, 11, 12, 13, 14, 15, 16];
const clock = (h: number) => `${h > 12 ? h - 12 : h} ${h < 12 ? "AM" : "PM"}`;

/** The day and the hour at the school now, wherever the visitor is. */
const atSchool = () => {
  const now = new Date(Date.now() + 5.5 * 3600_000).toISOString();
  return { day: now.slice(0, 10), hour: Number(now.slice(11, 13)) };
};

const isSunday = (day: string) => new Date(`${day}T00:00:00Z`).getUTCDay() === 0;

/** Hours a family can still choose on a day. None on Sundays or past days. */
export function slotsOn(day: string): string[] {
  const now = atSchool();
  if (!day || day < now.day || isSunday(day)) return [];
  return STARTS.filter((h) => day > now.day || h > now.hour).map(
    (h) => `${clock(h)} to ${clock(h + 1)}`,
  );
}

/** The next day with an hour left in it. */
export function firstVisitDay(): string {
  const d = new Date(`${atSchool().day}T00:00:00Z`);
  while (!slotsOn(d.toISOString().slice(0, 10)).length)
    d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** What to tell a parent about a day that cannot be booked, or "" if it can. */
export function dayProblem(day: string): string {
  if (!day || slotsOn(day).length) return "";
  if (isSunday(day))
    return "The school is closed on Sundays. Choose a day from Monday to Saturday.";
  return day === atSchool().day
    ? "Visits are over for today. Choose another day."
    : "That day has gone. Choose a later one.";
}

/** "2027-01-09" as "Saturday 9 January". */
export const dayName = (day: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
