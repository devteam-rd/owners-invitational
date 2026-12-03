import { logos } from "@/content/brand";
import { event } from "@/content/site";
import { LogoImage } from "./LogoImage";
import { shell } from "./shell";

export function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="h-px bg-gold" />
      <div
        className={`${shell} flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between`}
      >
        <div className="flex items-center gap-4">
          <LogoImage
            src={logos.markOnCream}
            alt=""
            width={106}
            height={80}
            className="h-10 w-auto bg-cream"
          />
          <div>
            <p className="font-display text-[1.85rem] leading-[0.95] text-[#f2e9df]">
              The Owners
              <span className="block">Invitational</span>
            </p>
            <p className="mt-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold">
              {event.hostedBy}
            </p>
          </div>
        </div>
        <div className="max-w-sm text-sm leading-relaxed text-[#f2e9df]/75 md:text-right">
          <p>Internal event hub</p>
          <p>{event.datesFull}</p>
          <p>{event.venue}</p>
          <p className="mt-3 text-[#f2e9df]">Not for public distribution.</p>
        </div>
      </div>
    </footer>
  );
}
