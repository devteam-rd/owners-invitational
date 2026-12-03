import type { ReactNode } from "react";

export function Callout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <aside className="border-l-2 border-gold bg-paper px-5 py-4 md:px-6">
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink">
        {title}
      </p>
      <div className="mt-2 max-w-3xl text-base leading-relaxed text-ink">
        {children}
      </div>
    </aside>
  );
}
