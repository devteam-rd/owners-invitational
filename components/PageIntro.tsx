import Image from "next/image";
import { shell } from "./shell";

export function PageIntro({
  eyebrow,
  title,
  lede,
  image,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  image?: { src: string; alt: string };
}) {
  return (
    <header className="border-b border-line">
      <div
        className={`${shell} grid gap-8 py-10 md:py-14 ${
          image ? "md:grid-cols-[minmax(0,1.25fr)_minmax(16rem,0.85fr)] md:items-end" : ""
        }`}
      >
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-teal-ink">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-[3.1rem] leading-[0.92] text-ink md:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{lede}</p>
        </div>
        {image ? (
          <figure className="relative aspect-[4/3] overflow-hidden bg-forest">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 36vw, 100vw"
            />
          </figure>
        ) : null}
      </div>
    </header>
  );
}
