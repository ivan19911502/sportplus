import Link from "next/link";
import { matchesHref, type MatchFilters, type MatchStatusFilter } from "@/lib/matchFilters";
import type { Team } from "@/lib/types";

const STATUS_LABELS: { value: MatchStatusFilter; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "upcoming", label: "Предстоящие" },
  { value: "played", label: "Сыгранные" },
];

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: string;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`inline-block rounded-full border px-3 py-1 text-sm ${
        active
          ? "border-emerald-700 bg-emerald-700 text-white"
          : "border-zinc-300 bg-white text-zinc-700 hover:border-emerald-700"
      }`}
    >
      {children}
    </Link>
  );
}

/** Filters are plain links with query params — no client JS needed. */
export function MatchFilterBar({ filters, teams }: { filters: MatchFilters; teams: Team[] }) {
  return (
    <div className="grid gap-3">
      <nav aria-label="Статус матчей">
        <ul className="flex flex-wrap gap-2">
          {STATUS_LABELS.map((s) => (
            <li key={s.value}>
              <FilterLink
                href={matchesHref({ ...filters, status: s.value })}
                active={filters.status === s.value}
              >
                {s.label}
              </FilterLink>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Команда">
        <ul className="flex flex-wrap gap-2">
          <li>
            <FilterLink href={matchesHref({ ...filters, team: null })} active={filters.team === null}>
              Все команды
            </FilterLink>
          </li>
          {teams.map((t) => (
            <li key={t.slug}>
              <FilterLink
                href={matchesHref({ ...filters, team: t.slug })}
                active={filters.team === t.slug}
              >
                {t.name}
              </FilterLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
