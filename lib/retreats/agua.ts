// Card details for the Restore: September Reset retreat (Água) (September 2027).
//
// Restore is built in code rather than in the Studio, so this card is added by
// hand to the retreat lists on the home page and /events. Its full page is
// app/(site)/retreats/restore/page.tsx.

export const AGUA_SLUG = "restore";
export const AGUA_HREF = `/retreats/${AGUA_SLUG}`;

export const aguaCard = {
  _id: "code-restore",
  title: "Restore: September Reset",
  slug: { current: AGUA_SLUG },
  subtitle: "Água · A somatic water retreat in the wild north of Portugal",
  tagline: "Five days in the wild north of Portugal to recover and come back clearer.",
  locationLine: "Tinhela610, northern Portugal",
  dateStart: "2027-09-17T12:00:00.000Z",
  dateEnd: "2027-09-21T12:00:00.000Z",
  status: "upcoming" as const,
  image: {
    src: "/images/agua/river-valley.jpg",
    alt: "The river winding through the wooded valley at Tinhela610",
  },
};
