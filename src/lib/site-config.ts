/**
 * Site-wide configuration.
 * The availability quarter is worked out from today's date, so nothing here
 * needs a quarterly update. Show it with <Availability /> (src/components),
 * which also corrects pages that were built before the quarter changed.
 */

export const SITE = {
  availability: {
    /** Fractional CMO seats offered every quarter */
    seatsOpen: 2,
    /** Start showing the next quarter this many days before the current one ends */
    leadDays: 14,
    service: "Fractional CMO",
  },
  speaking: {
    /** Year the /speaking page says bookings are open for */
    bookingYear: 2027,
  },
} as const;

/** "2027 bookings open" — /speaking hero and booking copy */
export const speakingBookingLabel = `${SITE.speaking.bookingYear} bookings open`;

/** "Q1 2027": the quarter being sold on the given date (UTC). */
export function openQuarter(now: Date = new Date()): string {
  const d = new Date(now.getTime() + SITE.availability.leadDays * 86_400_000);
  return `Q${Math.floor(d.getUTCMonth() / 3) + 1} ${d.getUTCFullYear()}`;
}
