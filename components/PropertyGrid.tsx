import type { ReactNode } from "react";

export type Property = {
  label: string;
  value: ReactNode;
};

export function PropertyGrid({ items }: { items: Property[] }) {
  return (
    <dl className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="bg-paper px-5 py-4">
          <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-teal-ink">
            {item.label}
          </dt>
          <dd className="mt-1.5 text-base leading-snug text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
