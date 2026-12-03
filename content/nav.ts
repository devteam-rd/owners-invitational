/**
 * Sections shown in the nav, in this order.
 *
 * To add a tab:
 * 1. Add an entry to `navItems`.
 * 2. Put the copy in a new file under `content/`.
 * 3. Add a route at `app/<slug>/page.tsx`.
 *
 * The header reads this list only. It does not need a code change
 * beyond the new entry when you add a section.
 */
export type NavItem = {
  slug: string;
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { slug: "schedule", label: "Schedule", href: "/schedule" },
  { slug: "hospitality", label: "Hospitality", href: "/hospitality" },
  { slug: "marketing", label: "Marketing", href: "/marketing" },
];
