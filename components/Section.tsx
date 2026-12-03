import type { ReactNode } from "react";
import { shell } from "./shell";

export function Section({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section className={`${shell} py-12 md:py-16`}>
      <div className="mb-7 max-w-3xl">
        <h2 className="font-display text-[2rem] leading-none text-ink md:text-[2.6rem]">
          {title}
        </h2>
        <div className="mt-4 h-px w-14 bg-gold" aria-hidden="true" />
        {intro ? (
          <p className="mt-4 text-base leading-relaxed text-muted">{intro}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
