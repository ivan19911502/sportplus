export type Team = {
  id: string;
  slug: string;
  name: string;
  city: string;
  founded: number;
};

export type MatchStatus = "played" | "scheduled";

export type Match = {
  id: string;
  round: number;
  /** ISO 8601 date-time of kickoff. */
  date: string;
  homeTeamId: string;
  awayTeamId: string;
  status: MatchStatus;
  homeScore?: number;
  awayScore?: number;
};

export type NewsItem = {
  slug: string;
  title: string;
  /** ISO 8601 date (YYYY-MM-DD). */
  date: string;
  excerpt: string;
  body: string;
};

export type StandingRow = {
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
};

export type FormResult = "W" | "D" | "L";
