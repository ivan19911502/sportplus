import type { FormResult, Match, StandingRow, Team } from "./types";

export function computeStandings(teams: Team[], matches: Match[]): StandingRow[] {
  void teams;
  void matches;
  throw new Error("Not implemented");
}

export function teamForm(teamId: string, matches: Match[], n = 5): FormResult[] {
  void teamId;
  void matches;
  void n;
  throw new Error("Not implemented");
}
