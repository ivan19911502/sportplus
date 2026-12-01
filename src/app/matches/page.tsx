import type { Metadata } from "next";
import { Suspense } from "react";
import { MatchList } from "@/components/MatchCard";
import { MatchFilterBar } from "@/components/MatchFilterBar";
import { getMatches, getTeamBySlug, getTeams } from "@/lib/data";
import { filterMatches, groupByRound, parseMatchFilters } from "@/lib/matchFilters";

export const metadata: Metadata = {
  title: "Матчи",
  description: "Расписание и результаты всех матчей лиги по турам с фильтром по статусу и команде.",
};

async function FilteredMatches({ searchParams }: Pick<PageProps<"/matches">, "searchParams">) {
  const teams = getTeams();
  const filters = parseMatchFilters(
    await searchParams,
    teams.map((t) => t.slug),
  );
  const teamId = filters.team ? (getTeamBySlug(filters.team)?.id ?? null) : null;
  const rounds = groupByRound(filterMatches(getMatches(), { status: filters.status, teamId }));

  return (
    <>
      <MatchFilterBar filters={filters} teams={teams} />
      {rounds.length === 0 ? (
        <p className="mt-6 text-zinc-600">Подходящих матчей нет.</p>
      ) : (
        rounds.map(({ round, matches }) => (
          <section key={round} className="mt-6">
            <h2 className="mb-3 text-lg font-bold">{round}-й тур</h2>
            <MatchList matches={matches} />
          </section>
        ))
      )}
    </>
  );
}

export default function MatchesPage({ searchParams }: PageProps<"/matches">) {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold sm:text-3xl">Матчи</h1>
      <Suspense fallback={<p className="text-zinc-600">Загружаем матчи…</p>}>
        <FilteredMatches searchParams={searchParams} />
      </Suspense>
    </>
  );
}
