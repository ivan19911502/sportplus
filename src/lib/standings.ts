import type { FormResult, Match, StandingRow, Team } from "./types";

const POINTS = { win: 3, draw: 1, loss: 0 } as const;

type PlayedMatch = Match & { status: "played"; homeScore: number; awayScore: number };

function isPlayed(match: Match): match is PlayedMatch {
  return (
    match.status === "played" &&
    typeof match.homeScore === "number" &&
    typeof match.awayScore === "number"
  );
}

function emptyRow(team: Team): StandingRow {
  return {
    team,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDiff: 0,
    points: 0,
  };
}

function applyResult(row: StandingRow, scored: number, conceded: number): void {
  row.played += 1;
  row.goalsFor += scored;
  row.goalsAgainst += conceded;
  row.goalDiff = row.goalsFor - row.goalsAgainst;
  if (scored > conceded) {
    row.won += 1;
    row.points += POINTS.win;
  } else if (scored === conceded) {
    row.drawn += 1;
    row.points += POINTS.draw;
  } else {
    row.lost += 1;
    row.points += POINTS.loss;
  }
}

function compareRows(a: StandingRow, b: StandingRow): number {
  return (
    b.points - a.points ||
    b.goalDiff - a.goalDiff ||
    b.goalsFor - a.goalsFor ||
    a.team.name.localeCompare(b.team.name, "ru")
  );
}

/** League table from played matches only; scheduled matches are ignored. */
export function computeStandings(teams: Team[], matches: Match[]): StandingRow[] {
  const rows = new Map(teams.map((team) => [team.id, emptyRow(team)]));

  for (const match of matches) {
    if (!isPlayed(match)) continue;
    const home = rows.get(match.homeTeamId);
    const away = rows.get(match.awayTeamId);
    if (home) applyResult(home, match.homeScore, match.awayScore);
    if (away) applyResult(away, match.awayScore, match.homeScore);
  }

  return [...rows.values()].sort(compareRows);
}

/** Results of the team's last `n` played matches, newest first. */
export function teamForm(teamId: string, matches: Match[], n = 5): FormResult[] {
  return matches
    .filter(isPlayed)
    .filter((m) => m.homeTeamId === teamId || m.awayTeamId === teamId)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, n)
    .map((m) => {
      const isHome = m.homeTeamId === teamId;
      const scored = isHome ? m.homeScore : m.awayScore;
      const conceded = isHome ? m.awayScore : m.homeScore;
      if (scored > conceded) return "W";
      if (scored === conceded) return "D";
      return "L";
    });
}
