/*
 * Single source of truth for the company's age.
 *
 * Everything that displays "X years of experience / building / at Kodion"
 * derives from FOUNDING_DATE so the number rolls over automatically on each
 * anniversary — no annual copy edits across the site.
 */

// Kodion Softwares was founded on 19 May 2017 (month is 0-indexed in JS Date).
export const FOUNDING_DATE = new Date(2017, 4, 19);

/**
 * Full years the company has *completed* since founding, as of `now`.
 * The count increments only once the anniversary has passed in the current year.
 */
export function getYearsSinceFounding(now: Date = new Date()): number {
  let years = now.getFullYear() - FOUNDING_DATE.getFullYear();

  const monthDiff = now.getMonth() - FOUNDING_DATE.getMonth();
  const beforeAnniversary =
    monthDiff < 0 || (monthDiff === 0 && now.getDate() < FOUNDING_DATE.getDate());

  if (beforeAnniversary) years -= 1;

  return years;
}

/** Convenience: years completed so far, e.g. 9. */
export const yearsSinceFounding = getYearsSinceFounding();

/** Display string used in marketing copy, e.g. "9+". */
export const yearsExperience = `${yearsSinceFounding}+`;
