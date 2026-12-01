import type { Match } from "./types";

export type MatchStatusFilter = "all" | "upcoming" | "played";

/** Filters as they appear in the URL: team is identified by slug. */
export type MatchFilters = {
  status: MatchStatusFilter;
  team: string | null;
};

type SearchParams = Record<string, string | string[] | undefined>;

const STATUS_FILTERS: readonly MatchStatusFilter[] = ["all", "upcoming", "played"];

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Reads `?status=&team=` and falls back to "show everything" on invalid values. */
export function parseMatchFilters(
  params: SearchParams,
  teamSlugs: readonly string[],
): MatchFilters {
  const status = first(params.status);
  const team = first(params.team);
  return {
    status: STATUS_FILTERS.includes(status as MatchStatusFilter)
      ? (status as MatchStatusFilter)
      : "all",
    team: team !== undefined && teamSlugs.includes(team) ? team : null,
  };
}

export function filterMatches(
  matches: Match[],
  { status, teamId }: { status: MatchStatusFilter; teamId: string | null },
): Match[] {
  return matches.filter((m) => {
    if (status === "upcoming" && m.status !== "scheduled") return false;
    if (status === "played" && m.status !== "played") return false;
    if (teamId && m.homeTeamId !== teamId && m.awayTeamId !== teamId) return false;
    return true;
  });
}

export type RoundGroup = { round: number; matches: Match[] };

/** Groups matches by round (ascending), keeping the input order inside a round. */
export function groupByRound(matches: Match[]): RoundGroup[] {
  const groups = new Map<number, Match[]>();
  for (const m of matches) {
    const list = groups.get(m.round) ?? [];
    list.push(m);
    groups.set(m.round, list);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a - b)
    .map(([round, list]) => ({ round, matches: list }));
}

export function matchesHref({ status, team }: MatchFilters): string {
  const query = new URLSearchParams();
  if (status !== "all") query.set("status", status);
  if (team) query.set("team", team);
  const qs = query.toString();
  return qs ? `/matches?${qs}` : "/matches";
}
