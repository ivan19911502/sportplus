import { describe, expect, it } from "vitest";
import {
  filterMatches,
  groupByRound,
  matchesHref,
  parseMatchFilters,
} from "./matchFilters";
import type { Match } from "./types";

const TEAM_SLUGS = ["berkut", "volna"];

const match = (over: Partial<Match> & Pick<Match, "id">): Match => ({
  round: 1,
  date: "2026-11-01T14:00:00+03:00",
  homeTeamId: "t1",
  awayTeamId: "t2",
  status: "scheduled",
  ...over,
});

const MATCHES: Match[] = [
  match({ id: "a", round: 1, status: "played", homeScore: 1, awayScore: 0 }),
  match({ id: "b", round: 1, homeTeamId: "t3", awayTeamId: "t4", status: "played", homeScore: 2, awayScore: 2 }),
  match({ id: "c", round: 2, homeTeamId: "t2", awayTeamId: "t3" }),
  match({ id: "d", round: 2, homeTeamId: "t4", awayTeamId: "t1" }),
];

describe("parseMatchFilters", () => {
  it("без параметров — все матчи, без команды", () => {
    expect(parseMatchFilters({}, TEAM_SLUGS)).toEqual({ status: "all", team: null });
  });

  it("принимает корректные status и team", () => {
    expect(parseMatchFilters({ status: "upcoming", team: "volna" }, TEAM_SLUGS)).toEqual({
      status: "upcoming",
      team: "volna",
    });
    expect(parseMatchFilters({ status: "played" }, TEAM_SLUGS).status).toBe("played");
  });

  it("неверные значения игнорируются", () => {
    expect(parseMatchFilters({ status: "bogus", team: "nope" }, TEAM_SLUGS)).toEqual({
      status: "all",
      team: null,
    });
  });

  it("повторяющиеся параметры: берётся первое значение", () => {
    expect(
      parseMatchFilters({ status: ["played", "upcoming"], team: ["berkut", "volna"] }, TEAM_SLUGS),
    ).toEqual({ status: "played", team: "berkut" });
  });
});

describe("filterMatches", () => {
  it("status=all без команды возвращает всё", () => {
    expect(filterMatches(MATCHES, { status: "all", teamId: null }).map((m) => m.id)).toEqual([
      "a",
      "b",
      "c",
      "d",
    ]);
  });

  it("upcoming — только запланированные, played — только сыгранные", () => {
    expect(filterMatches(MATCHES, { status: "upcoming", teamId: null }).map((m) => m.id)).toEqual([
      "c",
      "d",
    ]);
    expect(filterMatches(MATCHES, { status: "played", teamId: null }).map((m) => m.id)).toEqual([
      "a",
      "b",
    ]);
  });

  it("фильтр по команде учитывает домашние и гостевые матчи", () => {
    expect(filterMatches(MATCHES, { status: "all", teamId: "t1" }).map((m) => m.id)).toEqual([
      "a",
      "d",
    ]);
  });

  it("фильтры комбинируются", () => {
    expect(filterMatches(MATCHES, { status: "upcoming", teamId: "t3" }).map((m) => m.id)).toEqual([
      "c",
    ]);
  });
});

describe("groupByRound", () => {
  it("группирует по турам по возрастанию номера", () => {
    const groups = groupByRound([MATCHES[2], MATCHES[0], MATCHES[3], MATCHES[1]]);
    expect(groups.map((g) => [g.round, g.matches.map((m) => m.id)])).toEqual([
      [1, ["a", "b"]],
      [2, ["c", "d"]],
    ]);
  });

  it("пустой список — пустые группы", () => {
    expect(groupByRound([])).toEqual([]);
  });
});

describe("matchesHref", () => {
  it("значения по умолчанию не попадают в URL", () => {
    expect(matchesHref({ status: "all", team: null })).toBe("/matches");
  });

  it("собирает query-параметры", () => {
    expect(matchesHref({ status: "played", team: null })).toBe("/matches?status=played");
    expect(matchesHref({ status: "all", team: "volna" })).toBe("/matches?team=volna");
    expect(matchesHref({ status: "upcoming", team: "volna" })).toBe(
      "/matches?status=upcoming&team=volna",
    );
  });
});
