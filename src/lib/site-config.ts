/**
 * Site-wide configuration — update this file each quarter.
 * One place to change: availability quarter/year, seats open, and service.
 */

export const SITE = {
  availability: {
    /** Current open quarter: "Q1" | "Q2" | "Q3" | "Q4" */
    quarter: "Q4",
    year: 2026,
    /** Number of Fractional CMO seats open this quarter */
    seatsOpen: 2,
    service: "Fractional CMO",
  },
  speaking: {
    /** Year the /speaking page says bookings are open for */
    bookingYear: 2027,
  },
} as const;

/** "2027 bookings open" — /speaking hero and booking copy */
export const speakingBookingLabel = `${SITE.speaking.bookingYear} bookings open`;

/** "Open for projects, Q4 2026" */
export const availabilityLabel =
  `Open for projects, ${SITE.availability.quarter} ${SITE.availability.year}`;

/** "1 seats open · Fractional CMO" */
export const seatsLabel =
  `${SITE.availability.seatsOpen} seats open · ${SITE.availability.service}`;

/** "2 FRACTIONAL CMO SPOTS · Q4 2026" — footer, CTA ticker, /fractional-cmo */
export const cmoSpotsLabel =
  `${SITE.availability.seatsOpen} FRACTIONAL CMO SPOTS · ${SITE.availability.quarter} ${SITE.availability.year}`;
