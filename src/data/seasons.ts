// The little seasonal touches on the site. Each season has a date range
// (month is 1–12, both ends included) and the logo and hero react to it.
// To add one later, add an entry here and give it a look in Logo/Hero.

export type Season = "christmas";

type SeasonRange = {
  id: Season;
  from: { month: number; day: number };
  to: { month: number; day: number };
};

export const seasons: SeasonRange[] = [
  { id: "christmas", from: { month: 12, day: 20 }, to: { month: 12, day: 26 } },
];

// Works out which season (if any) a date falls in
export function getSeason(date: Date): Season | null {
  const today = (date.getMonth() + 1) * 100 + date.getDate();
  for (const s of seasons) {
    const start = s.from.month * 100 + s.from.day;
    const end = s.to.month * 100 + s.to.day;
    // Handles ranges that cross New Year (e.g. Dec 31 – Jan 3)
    const inRange = start <= end ? today >= start && today <= end : today >= start || today <= end;
    if (inRange) return s.id;
  }
  return null;
}
