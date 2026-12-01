import { describe, expect, it } from "vitest";
import matchesJson from "./matches.json";
import newsJson from "./news.json";
import teamsJson from "./teams.json";
import type { Match, NewsItem, Team } from "@/lib/types";

const teams: Team[] = teamsJson;
const matches = matchesJson as Match[];
const news: NewsItem[] = newsJson;

const unique = <T,>(values: T[]) => new Set(values).size === values.length;

describe("моки: команды", () => {
  it("8 команд с уникальными id и slug", () => {
    expect(teams).toHaveLength(8);
    expect(unique(teams.map((t) => t.id))).toBe(true);
    expect(unique(teams.map((t) => t.slug))).toBe(true);
  });
});

describe("моки: матчи", () => {
  const teamIds = new Set(teams.map((t) => t.id));

  it("28 матчей с уникальными id", () => {
    expect(matches).toHaveLength(28);
    expect(unique(matches.map((m) => m.id))).toBe(true);
  });

  it("полный круг: каждая пара команд встречается ровно один раз", () => {
    for (const m of matches) {
      expect(teamIds.has(m.homeTeamId)).toBe(true);
      expect(teamIds.has(m.awayTeamId)).toBe(true);
      expect(m.homeTeamId).not.toBe(m.awayTeamId);
    }
    const pairs = matches.map((m) => [m.homeTeamId, m.awayTeamId].sort().join("|"));
    expect(new Set(pairs).size).toBe(28);
  });

  it("7 туров по 4 матча, каждая команда играет в туре один раз", () => {
    for (let round = 1; round <= 7; round++) {
      const inRound = matches.filter((m) => m.round === round);
      expect(inRound).toHaveLength(4);
      const ids = inRound.flatMap((m) => [m.homeTeamId, m.awayTeamId]);
      expect(new Set(ids).size).toBe(8);
    }
  });

  it("туры 1–5 сыграны со счётом (20 матчей)", () => {
    const played = matches.filter((m) => m.status === "played");
    expect(played).toHaveLength(20);
    for (const m of played) {
      expect(m.round).toBeLessThanOrEqual(5);
      expect(Number.isInteger(m.homeScore)).toBe(true);
      expect(Number.isInteger(m.awayScore)).toBe(true);
    }
  });

  it("туры 6–7 запланированы без счёта (8 матчей)", () => {
    const scheduled = matches.filter((m) => m.status === "scheduled");
    expect(scheduled).toHaveLength(8);
    for (const m of scheduled) {
      expect(m.round).toBeGreaterThanOrEqual(6);
      expect(m.homeScore).toBeUndefined();
      expect(m.awayScore).toBeUndefined();
    }
  });

  it("даты матчей корректны", () => {
    for (const m of matches) {
      expect(Number.isNaN(Date.parse(m.date))).toBe(false);
    }
  });
});

describe("моки: новости", () => {
  it("6 новостей с уникальными slug и заполненными полями", () => {
    expect(news).toHaveLength(6);
    expect(unique(news.map((n) => n.slug))).toBe(true);
    for (const n of news) {
      expect(n.title).not.toBe("");
      expect(n.excerpt).not.toBe("");
      expect(n.body).not.toBe("");
      expect(Number.isNaN(Date.parse(n.date))).toBe(false);
    }
  });
});
