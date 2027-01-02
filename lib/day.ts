/**
 * The school's hours, in one place. Times are hours on a 24-hour clock, so
 * 8.5 is 8:30 AM. Every page that states one of these reads it from here.
 */
export const HOURS = {
  /** Day school, day boarding and boarders all start together. */
  start: 8.5,
  /** Lessons end. Day school goes home, the others have lunch. */
  lessonsEnd: 14,
  /** Day boarders go home. */
  dayBoardingEnd: 17,
  /** Boarders wake. */
  wake: 6,
  /** Boarders' lights are off by now. */
  lightsOff: 22,
};

/** 8.5 is "8:30 AM" and 14 is "2 PM", or "2:00 PM" when full. */
export function clock(h: number, full = false) {
  const m = Math.round((h % 1) * 60);
  const minutes = m || full ? `:${String(m).padStart(2, "0")}` : "";
  return `${Math.floor(h) % 12 || 12}${minutes} ${h < 12 ? "AM" : "PM"}`;
}

export const START = clock(HOURS.start);
export const LESSONS_END = clock(HOURS.lessonsEnd);
export const DAY_BOARDING_END = clock(HOURS.dayBoardingEnd);
