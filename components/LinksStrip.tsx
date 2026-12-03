import { linksStrip } from "@/content/links";
import { ExternalLink } from "./ExternalLink";
import { shell } from "./shell";

export function LinksStrip() {
  return (
    <nav aria-label="Event resources">
      <ul className={`${shell} flex flex-wrap gap-x-8 gap-y-3 py-3`}>
        {linksStrip.map((link) => (
          <li key={link.href}>
            <ExternalLink href={link.href} className="group block min-w-[9.5rem]">
              <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink group-hover:text-teal-ink">
                {link.title}
              </span>
              <span className="mt-0.5 block text-xs text-muted group-hover:text-ink">
                {link.source}
              </span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
