import { describe, expect, it } from "vitest";
import {
  getMatches,
  getNews,
  getNewsBySlug,
  getRecentResults,
  getStandings,
  getTeamById,
  getTeamBySlug,
  getTeamMatches,
  getTeams,
  getUpcomingMatches,
} from "./data";

const time = (iso: string) => Date.parse(iso);

describe("команды", () => {
  it("getTeams возвращает все 8 команд", () => {
    expect(getTeams()).toHaveLength(8);
  });

  it("getTeamBySlug находит команду и возвращает undefined для неизвестного slug", () => {
    expect(getTeamBySlug("berkut")?.name).toBe("Беркут");
    expect(getTeamBySlug("net-takoy")).toBeUndefined();
  });

  it("getTeamById находит команду по id", () => {
    const team = getTeams()[0];
    expect(getTeamById(team.id)).toEqual(team);
    expect(getTeamById("nope")).toBeUndefined();
  });
});

describe("матчи", () => {
  it("getMatches возвращает все 28 матчей", () => {
    expect(getMatches()).toHaveLength(28);
  });

  it("getUpcomingMatches: только scheduled, от ближайших к дальним, не больше N", () => {
    const upcoming = getUpcomingMatches(5);

    expect(upcoming).toHaveLength(5);
    expect(upcoming.every((m) => m.status === "scheduled")).toBe(true);
    for (let i = 1; i < upcoming.length; i++) {
      expect(time(upcoming[i].date)).toBeGreaterThanOrEqual(time(upcoming[i - 1].date));
    }
    expect(upcoming.slice(0, 4).every((m) => m.round === 6)).toBe(true);
    expect(upcoming[4].round).toBe(7);
  });

  it("getUpcomingMatches без N отдаёт все 8 запланированных", () => {
    expect(getUpcomingMatches()).toHaveLength(8);
  });

  it("getRecentResults: только played, от новых к старым, не больше N", () => {
    const recent = getRecentResults(6);

    expect(recent).toHaveLength(6);
    expect(recent.every((m) => m.status === "played")).toBe(true);
    for (let i = 1; i < recent.length; i++) {
      expect(time(recent[i].date)).toBeLessThanOrEqual(time(recent[i - 1].date));
    }
    expect(recent.slice(0, 4).every((m) => m.round === 5)).toBe(true);
    expect(recent[4].round).toBe(4);
  });

  it("getRecentResults без N отдаёт все 20 сыгранных", () => {
    expect(getRecentResults()).toHaveLength(20);
  });

  it("getTeamMatches: все 7 матчей команды в хронологическом порядке", () => {
    const team = getTeamBySlug("berkut")!;
    const list = getTeamMatches(team.id);

    expect(list).toHaveLength(7);
    expect(list.every((m) => m.homeTeamId === team.id || m.awayTeamId === team.id)).toBe(true);
    expect(list.map((m) => m.round)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("getTeamMatches для неизвестной команды пуст", () => {
    expect(getTeamMatches("nope")).toEqual([]);
  });
});

describe("таблица", () => {
  it("getStandings считает таблицу по мокам: 8 строк, по 5 игр", () => {
    const rows = getStandings();
    expect(rows).toHaveLength(8);
    expect(rows.every((r) => r.played === 5)).toBe(true);
  });
});

describe("новости", () => {
  it("getNews: все 6 новостей от новых к старым", () => {
    const news = getNews();

    expect(news).toHaveLength(6);
    for (let i = 1; i < news.length; i++) {
      expect(time(news[i].date)).toBeLessThanOrEqual(time(news[i - 1].date));
    }
  });

  it("getNews(N) ограничивает количество", () => {
    const latest = getNews(3);
    expect(latest).toEqual(getNews().slice(0, 3));
  });

  it("getNewsBySlug находит новость и возвращает undefined для неизвестного slug", () => {
    expect(getNewsBySlug("anons-6-tura")?.title).toContain("шестого тура");
    expect(getNewsBySlug("net-takoy")).toBeUndefined();
  });
});
