/**
 * Logo paths and the event palette.
 *
 * The files in `public/brand/` are low-resolution crops from Phil Stewart's
 * December 2, 2026 brand boards. Keep them small on the page.
 *
 * When vectors arrive, either replace the files and keep these names, or
 * point the paths below at the new files (SVG is fine). The favicon is
 * `app/icon.png` — replace that file too if the mark changes.
 *
 * Spare marks (not currently placed in the layout, ready to swap in):
 * markSmallCream, markOnDark.
 */
export const logos = {
  lockup: "/brand/lockup-wordmark.png",
  markOnCream: "/brand/mark-primary.png",
  markSmallCream: "/brand/mark-small-cream.png",
  markOnDark: "/brand/mark-small-dark.png",
  avatar: "/brand/avatar.png",
} as const;

export const photos = {
  hero: {
    src: "/venue/hero.jpg",
    alt: "Sunset over the desert course at JW Marriott Phoenix Desert Ridge, with saguaros and the mountain behind the green.",
  },
  golf: {
    src: "/venue/golf.jpg",
    alt: "Desert fairway and bunkers in late light, looking toward the mountains.",
  },
  fairway: {
    src: "/venue/fairway.jpg",
    alt: "A green with a pin flag, a saguaro, and the resort beyond the fairway.",
  },
  firepit: {
    src: "/venue/firepit.jpg",
    alt: "Evening fire pit and lounge at the JW Marriott Phoenix Desert Ridge.",
  },
} as const;

export type PaletteColor = {
  name: string;
  hex: string;
  note: string;
  /** Ivory type when the swatch is a dark field. */
  onDark?: boolean;
};

export const palette: PaletteColor[] = [
  { name: "Cream", hex: "#F2E9DF", note: "Ground" },
  { name: "Ink", hex: "#121D18", note: "Type and mark", onDark: true },
  { name: "Forest", hex: "#16221C", note: "Dark field", onDark: true },
  { name: "Teal", hex: "#059087", note: "Flag and accent" },
  { name: "Gold", hex: "#C4A574", note: "Hairline" },
];
