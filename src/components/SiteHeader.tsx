import Link from "next/link";
import { LEAGUE_NAME, NAV_ITEMS } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-b border-emerald-800 bg-emerald-700 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-lg font-bold leading-tight sm:text-xl">
          {LEAGUE_NAME}
        </Link>
        <nav aria-label="Основная навигация">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium sm:text-base">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded px-1 py-1 hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
