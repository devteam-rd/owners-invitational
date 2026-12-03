import type { Metadata } from "next";
import Image from "next/image";
import { Blank } from "@/components/Blank";
import { Callout } from "@/components/Callout";
import { DataTable } from "@/components/DataTable";
import { ExternalLink } from "@/components/ExternalLink";
import { PropertyGrid } from "@/components/PropertyGrid";
import { Section } from "@/components/Section";
import { StatusText } from "@/components/StatusText";
import { shell } from "@/components/shell";
import { photos } from "@/content/brand";
import {
  atAGlance,
  days,
  keyVendors,
  sundayNote,
  tentativeNote,
} from "@/content/schedule";
import { event } from "@/content/site";

export const metadata: Metadata = {
  title: "Schedule",
};

export default function SchedulePage() {
  return (
    <>
      <section className="relative min-h-[26rem] bg-forest text-cream md:min-h-[34rem]">
        <Image
          src={photos.hero.src}
          alt={photos.hero.alt}
          fill
          priority
          className="object-cover object-[center_45%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/80 to-forest/35" />
        <div
          className={`${shell} relative flex min-h-[26rem] flex-col justify-end py-10 md:min-h-[34rem] md:py-14`}
        >
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-gold">
            Tentative
          </p>
          <h1 className="mt-3 font-display text-6xl leading-[0.9] md:text-8xl">
            Schedule
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-snug text-cream/90">
            {event.datesFull}
          </p>
          <p className="mt-1 text-base text-cream/75">
            {event.venue} · {event.region}
          </p>
        </div>
      </section>

      <Section title="Event at a glance">
        <PropertyGrid
          items={atAGlance.map((item) => ({
            label: item.label,
            value:
              item.label === "Status" ? (
                <StatusText status={item.value} />
              ) : item.href ? (
                <ExternalLink
                  href={item.href}
                  className="underline decoration-gold underline-offset-4 hover:decoration-teal"
                >
                  {item.value}
                </ExternalLink>
              ) : (
                item.value
              ),
          }))}
        />
        <div className="mt-6">
          <Callout title={tentativeNote.title}>{tentativeNote.body}</Callout>
        </div>
      </Section>

      <Section title="Daily schedule">
        <p className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="inline-block h-3.5 w-1 bg-teal" aria-hidden="true" />
            Confirmed
          </span>
          <span>TBC means to be confirmed. Only the shotgun starts are confirmed.</span>
        </p>
        <div className="space-y-6">
          {days.map((day) => (
            <article key={day.id} className="border border-line">
              <header className="flex items-baseline justify-between gap-4 bg-forest px-4 py-3 text-cream md:px-5">
                <h3 className="font-display text-[1.85rem] leading-none">
                  {day.weekday}
                </h3>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold">
                  {day.date}
                </p>
              </header>
              <ul>
                {day.items.map((item) => (
                  <li
                    key={item.item}
                    className={`border-t border-line px-4 py-4 md:px-5 ${
                      item.confirmed
                        ? "border-l-2 border-l-teal bg-paper"
                        : "border-l-2 border-l-transparent"
                    }`}
                  >
                    <div className="grid gap-1 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,1fr)] md:items-baseline md:gap-6">
                      <p className="font-medium text-ink">{item.item}</p>
                      <p className={item.confirmed ? "font-semibold text-ink" : "text-muted"}>
                        <Blank value={item.time} />
                        {item.confirmed ? (
                          <span className="ml-2 align-middle text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-teal-ink">
                            Confirmed
                          </span>
                        ) : null}
                      </p>
                      <p className="text-muted">
                        <Blank value={item.place} />
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-2xl border-t border-gold pt-4 text-base leading-relaxed text-muted">
          {sundayNote}
        </p>
      </Section>

      <figure className="relative h-52 bg-forest md:h-72">
        <Image
          src={photos.golf.src}
          alt={photos.golf.alt}
          fill
          loading="eager"
          className="object-cover object-[center_40%]"
          sizes="100vw"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-forest/85">
          <p className={`${shell} py-3 text-sm text-cream`}>
            Wildfire Golf Club · Palmer Course Friday and Faldo Course Saturday,
            both 1:00 PM MST shotgun starts
          </p>
        </figcaption>
      </figure>

      <Section title="Key vendors">
        <DataTable
          caption="Key vendors"
          rows={keyVendors}
          rowKey={(row) => row.vendor}
          columns={[
            {
              header: "Vendor",
              cell: (row) => row.vendor,
              className: "font-medium",
            },
            {
              header: "Role",
              cell: (row) => row.role,
            },
            {
              header: "Contact",
              cell: (row) => <Blank value={row.contact} />,
            },
          ]}
        />
      </Section>
    </>
  );
}
