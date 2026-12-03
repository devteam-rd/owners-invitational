import { palette, type PaletteColor } from "@/content/brand";

function Swatch({
  color,
  className,
}: {
  color: PaletteColor;
  className?: string;
}) {
  return (
    <li
      className={`flex min-h-36 flex-col justify-between p-4 ${className ?? ""}`}
      style={{
        backgroundColor: color.hex,
        color: color.onDark ? "#F2E9DF" : "#121D18",
        boxShadow: "inset 0 0 0 1px rgba(18, 29, 24, 0.14)",
      }}
    >
      <span className="font-display text-[1.7rem] leading-none">{color.name}</span>
      <span>
        <span className="block text-sm tracking-wide">{color.hex}</span>
        <span className="mt-1 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] opacity-80">
          {color.note}
        </span>
      </span>
    </li>
  );
}

export function Palette() {
  return (
    <ul className="grid grid-cols-2 gap-px bg-line md:grid-cols-5">
      {palette.map((color) => (
        <Swatch
          key={color.hex}
          color={color}
          className={color.name === "Gold" ? "col-span-2 md:col-span-1" : undefined}
        />
      ))}
    </ul>
  );
}
