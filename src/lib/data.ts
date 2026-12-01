import matchesJson from "@/data/matches.json";
import newsJson from "@/data/news.json";
import teamsJson from "@/data/teams.json";
import { computeStandings } from "./standings";
import type { Match, NewsItem, StandingRow, Team } from "./types";

const teams: Team[] = teamsJson;
const matches = matchesJson as Match[];
const news: NewsItem[] = newsJson;

const byDateAsc = (a: { date: string }, b: { date: string }) =>
  Date.parse(a.date) - Date.parse(b.date);
const byDateDesc = (a: { date: string }, b: { date: string }) => byDateAsc(b, a);

export function getTeams(): Team[] {
  return [...teams];
}

export function getTeamById(id: string): Team | undefined {
  return teams.find((t) => t.id === id);
}

export function getTeamBySlug(slug: string): Team | undefined {
  return teams.find((t) => t.slug === slug);
}

export function getMatches(): Match[] {
  return [...matches].sort(byDateAsc);
}

/** Scheduled matches, nearest first. Without `n` returns all of them. */
export function getUpcomingMatches(n?: number): Match[] {
  return matches
    .filter((m) => m.status === "scheduled")
    .sort(byDateAsc)
    .slice(0, n);
}

/** Played matches, newest first. Without `n` returns all of them. */
export function getRecentResults(n?: number): Match[] {
  return matches
    .filter((m) => m.status === "played")
    .sort(byDateDesc)
    .slice(0, n);
}

/** All matches of the team in chronological order. */
export function getTeamMatches(teamId: string): Match[] {
  return matches
    .filter((m) => m.homeTeamId === teamId || m.awayTeamId === teamId)
    .sort(byDateAsc);
}

export function getStandings(): StandingRow[] {
  return computeStandings(teams, matches);
}

/** News, newest first. Without `n` returns all of them. */
export function getNews(n?: number): NewsItem[] {
  return [...news].sort(byDateDesc).slice(0, n);
}

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return news.find((item) => item.slug === slug);
}
