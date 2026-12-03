"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/content/nav";
import { shell } from "./shell";

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Sections" className="border-t border-line">
      <ul className={`${shell} flex`}>
        {navItems.map((item) => {
          const active = pathname === item.href;

          return (
            <li key={item.href} className="min-w-0 flex-1 sm:flex-none">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`block border-b-2 px-1 py-3 text-center text-[0.72rem] font-semibold uppercase tracking-[0.16em] sm:px-4 sm:text-left ${
                  active
                    ? "border-teal text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
