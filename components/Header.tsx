import Link from "next/link";
import { logos } from "@/content/brand";
import { event } from "@/content/site";
import { LinksStrip } from "./LinksStrip";
import { LogoImage } from "./LogoImage";
import { SiteNav } from "./SiteNav";
import { shell } from "./shell";

export function Header() {
  return (
    <>
      <header className="bg-cream">
        <div className="h-1.5 bg-forest" />
        <div className="h-px bg-gold" />
        <div className={`${shell} flex items-center justify-between gap-4 py-4 md:py-5`}>
          <Link href="/schedule" className="shrink-0">
            <LogoImage
              src={logos.lockup}
              alt={event.officialTitle}
              width={168}
              height={170}
              className="h-16 w-auto md:h-[5.25rem]"
            />
          </Link>
          <div className="text-right">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-teal-ink">
              Internal
            </p>
            <p className="mt-1 font-display text-xl leading-none text-ink md:text-[1.65rem]">
              {event.datesLabel}
            </p>
            <p className="mt-1 hidden text-sm text-muted sm:block">
              {event.region}
            </p>
          </div>
        </div>
      </header>
      <div className="sticky top-0 z-30 border-b border-gold bg-cream">
        <LinksStrip />
        <SiteNav />
      </div>
    </>
  );
}
