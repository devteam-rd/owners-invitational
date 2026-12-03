import Link from "next/link";
import { shell } from "@/components/shell";

export default function NotFound() {
  return (
    <div className={`${shell} py-20`}>
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-teal-ink">
        Missing page
      </p>
      <h1 className="mt-3 font-display text-5xl leading-none text-ink">
        That page is not in the hub.
      </h1>
      <p className="mt-4 max-w-lg text-muted">
        The section may have moved. The schedule is the place to start.
      </p>
      <Link
        href="/schedule"
        className="mt-6 inline-block border-b border-gold pb-0.5 text-ink"
      >
        Back to the schedule
      </Link>
    </div>
  );
}
