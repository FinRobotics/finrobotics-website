/** Shared team list for the home teaser and the about page. Roles come from the locales. */
export const TEAM_MEMBERS: { name: string; image: string; linkedin?: string }[] = [
  {
    name: "Prof. Dr. Paul Pronobis",
    image: "/images/paul-headshot.png",
    linkedin: "https://it.linkedin.com/in/paul-pronobis",
  },
  {
    name: "Tobias Lämmle",
    image: "/images/tobi-headshot.png",
    linkedin: "https://de.linkedin.com/in/tobias-laemmle",
  },
  {
    name: "Valentin Luther",
    image: "/images/valentin-headshot.webp",
  },
  {
    name: "Lorenzo Chiarion Casoni",
    image: "/images/lorenzo-headshot.webp",
  },
];

export function teamInitials(name: string): string {
  const cleaned = name.replace(/^Prof\.\s*Dr\.\s*/i, "");
  const parts = cleaned.split(/\s+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}
