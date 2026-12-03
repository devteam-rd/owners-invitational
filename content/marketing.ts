/**
 * Marketing vendors. Status stays "Open" until someone is booked.
 * Notes can hold a short reminder, such as the rope hat.
 */

export type MarketingVendor = {
  category: string;
  vendor: string;
  contact: string;
  quote: string;
  status: string;
  notes: string;
};

export const vendorsIntro =
  "Phil Stewart posted a brand board in #owners-invitational on December 2, 2026. A rope hat is wanted for merch.";

export const marketingVendors: MarketingVendor[] = [
  {
    category: "Videography",
    vendor: "—",
    contact: "—",
    quote: "—",
    status: "Open",
    notes: "—",
  },
  {
    category: "Photography",
    vendor: "—",
    contact: "—",
    quote: "—",
    status: "Open",
    notes: "—",
  },
  {
    category: "Branded materials",
    vendor: "—",
    contact: "—",
    quote: "—",
    status: "Open",
    notes: "—",
  },
  {
    category: "Merch",
    vendor: "—",
    contact: "—",
    quote: "—",
    status: "Open",
    notes: "Rope hat wanted",
  },
];

export const paletteIntro =
  "Working colors from Phil Stewart's December 2, 2026 brand boards, for vendor briefs. Gold is a hairline, not a fill for large areas.";
