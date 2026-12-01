import type { Match, NewsItem, StandingRow, Team } from "./types";

const notImplemented = (): never => {
  throw new Error("Not implemented");
};

export const getTeams = (): Team[] => notImplemented();
export const getTeamById = (id: string): Team | undefined => (void id, notImplemented());
export const getTeamBySlug = (slug: string): Team | undefined => (void slug, notImplemented());
export const getMatches = (): Match[] => notImplemented();
export const getUpcomingMatches = (n?: number): Match[] => (void n, notImplemented());
export const getRecentResults = (n?: number): Match[] => (void n, notImplemented());
export const getTeamMatches = (teamId: string): Match[] => (void teamId, notImplemented());
export const getStandings = (): StandingRow[] => notImplemented();
export const getNews = (n?: number): NewsItem[] => (void n, notImplemented());
export const getNewsBySlug = (slug: string): NewsItem | undefined =>
  (void slug, notImplemented());
