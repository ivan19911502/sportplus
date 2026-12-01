import { describe, expect, it } from "vitest";
import { computeStandings, teamForm } from "./standings";
import type { Match, StandingRow, Team } from "./types";

function team(id: string, name = id): Team {
  return { id, slug: id, name, city: "Город", founded: 2000 };
}

let seq = 0;

function played(
  homeTeamId: string,
  awayTeamId: string,
  homeScore: number,
  awayScore: number,
  date = "2026-01-01T12:00:00+03:00",
): Match {
  seq += 1;
  return {
    id: `m${seq}`,
    round: 1,
    date,
    homeTeamId,
    awayTeamId,
    status: "played",
    homeScore,
    awayScore,
  };
}

function scheduled(homeTeamId: string, awayTeamId: string): Match {
  seq += 1;
  return {
    id: `m${seq}`,
    round: 1,
    date: "2026-02-01T12:00:00+03:00",
    homeTeamId,
    awayTeamId,
    status: "scheduled",
  };
}

function rowOf(rows: StandingRow[], id: string): StandingRow {
  const row = rows.find((r) => r.team.id === id);
  if (!row) throw new Error(`no row for ${id}`);
  return row;
}

const stats = (r: StandingRow) => ({
  played: r.played,
  won: r.won,
  drawn: r.drawn,
  lost: r.lost,
  goalsFor: r.goalsFor,
  goalsAgainst: r.goalsAgainst,
  goalDiff: r.goalDiff,
  points: r.points,
});

describe("computeStandings", () => {
  it("победа даёт 3 очка, поражение 0, считает И/В/Н/П и мячи", () => {
    const rows = computeStandings([team("a"), team("b")], [played("a", "b", 3, 1)]);

    expect(stats(rowOf(rows, "a"))).toEqual({
      played: 1,
      won: 1,
      drawn: 0,
      lost: 0,
      goalsFor: 3,
      goalsAgainst: 1,
      goalDiff: 2,
      points: 3,
    });
    expect(stats(rowOf(rows, "b"))).toEqual({
      played: 1,
      won: 0,
      drawn: 0,
      lost: 1,
      goalsFor: 1,
      goalsAgainst: 3,
      goalDiff: -2,
      points: 0,
    });
  });

  it("победа гостей засчитывается гостям", () => {
    const rows = computeStandings([team("a"), team("b")], [played("a", "b", 0, 2)]);

    expect(rowOf(rows, "b").points).toBe(3);
    expect(rowOf(rows, "b").won).toBe(1);
    expect(rowOf(rows, "a").lost).toBe(1);
  });

  it("ничья даёт по 1 очку обеим командам", () => {
    const rows = computeStandings([team("a"), team("b")], [played("a", "b", 2, 2)]);

    for (const id of ["a", "b"]) {
      expect(stats(rowOf(rows, id))).toEqual({
        played: 1,
        won: 0,
        drawn: 1,
        lost: 0,
        goalsFor: 2,
        goalsAgainst: 2,
        goalDiff: 0,
        points: 1,
      });
    }
  });

  it("несыгранный матч не меняет таблицу", () => {
    const teams = [team("a"), team("b"), team("c")];
    const base = [played("a", "b", 1, 0)];

    const before = computeStandings(teams, base);
    const after = computeStandings(teams, [...base, scheduled("c", "a")]);

    expect(after).toEqual(before);
  });

  it("сортирует по очкам по убыванию", () => {
    // a: 3 очка, разница -2, забито 1, название «Ястреб».
    // b: 1 очко, разница 0, забито 4, название «Арсенал».
    // Все дополнительные критерии ставят b выше a — решают только очки.
    const rows = computeStandings(
      [
        team("a", "Ястреб"),
        team("b", "Арсенал"),
        team("c", "Беркут"),
        team("d", "Волна"),
        team("e", "Гранит"),
      ],
      [played("a", "c", 1, 0), played("d", "a", 3, 0), played("b", "e", 4, 4)],
    );

    expect(rows.map((r) => r.team.id)).toEqual(["d", "a", "b", "e", "c"]);
  });

  it("при равных очках выше команда с лучшей разницей мячей", () => {
    // a: 3 очка, разница +2, забито 2, название «Ястреб».
    // b: 3 очка, разница +1, забито 5, название «Арсенал».
    // Забитые и название ставят b выше a — решает только разница.
    const rows = computeStandings(
      [team("a", "Ястреб"), team("b", "Арсенал"), team("c", "Беркут"), team("d", "Волна")],
      [played("a", "c", 2, 0), played("b", "d", 5, 4)],
    );

    expect(rows.slice(0, 2).map((r) => r.team.id)).toEqual(["a", "b"]);
  });

  it("при равной разнице выше команда, забившая больше", () => {
    // a: 3 очка, разница +1, забито 3, название «Ястреб».
    // b: 3 очка, разница +1, забито 1, название «Арсенал».
    // Название ставит b выше a — решают только забитые.
    const rows = computeStandings(
      [team("a", "Ястреб"), team("b", "Арсенал"), team("c", "Беркут"), team("d", "Волна")],
      [played("b", "c", 1, 0), played("a", "d", 3, 2)],
    );

    expect(rows.slice(0, 2).map((r) => r.team.id)).toEqual(["a", "b"]);
  });

  it("при полном равенстве сортирует по названию (ru)", () => {
    const rows = computeStandings(
      [team("x", "Ястреб"), team("y", "Беркут"), team("z", "Арсенал")],
      [],
    );

    expect(rows.map((r) => r.team.name)).toEqual(["Арсенал", "Беркут", "Ястреб"]);
  });

  it("сортирует названия по правилам русского языка, а не по кодам символов", () => {
    // По кодам «Ё» (U+0401) идёт раньше «Д», а строчные — после всех заглавных.
    const rows = computeStandings(
      ["Жемчуг", "Ёж", "Днепр", "Енисей", "арсенал", "Ястреб"].map((name, i) =>
        team(`t${i}`, name),
      ),
      [],
    );

    expect(rows.map((r) => r.team.name)).toEqual([
      "арсенал",
      "Днепр",
      "Ёж",
      "Енисей",
      "Жемчуг",
      "Ястреб",
    ]);
  });

  it("команда без сыгранных матчей есть в таблице с нулями", () => {
    const rows = computeStandings(
      [team("a"), team("b"), team("idle")],
      [played("a", "b", 1, 1), scheduled("idle", "a")],
    );

    expect(rows).toHaveLength(3);
    expect(stats(rowOf(rows, "idle"))).toEqual({
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalDiff: 0,
      points: 0,
    });
  });
});

describe("teamForm", () => {
  const day = (d: number) => `2026-03-${String(d).padStart(2, "0")}T12:00:00+03:00`;

  it("возвращает результаты сыгранных матчей от новых к старым", () => {
    const matches = [
      played("a", "b", 2, 0, day(1)), // W
      played("c", "a", 1, 1, day(2)), // D
      played("a", "d", 0, 1, day(3)), // L
      scheduled("a", "e"),
    ];

    expect(teamForm("a", matches)).toEqual(["L", "D", "W"]);
  });

  it("берёт не больше 5 последних матчей по умолчанию", () => {
    const matches = [
      played("a", "b", 0, 3, day(1)), // L — самый старый, не попадает
      played("a", "b", 1, 0, day(2)), // W
      played("b", "a", 1, 0, day(3)), // L
      played("a", "b", 2, 2, day(4)), // D
      played("b", "a", 0, 4, day(5)), // W
      played("a", "b", 1, 0, day(6)), // W
    ];

    expect(teamForm("a", matches)).toEqual(["W", "W", "D", "L", "W"]);
  });

  it("учитывает параметр n и не зависит от порядка во входном массиве", () => {
    const matches = [
      played("a", "b", 1, 0, day(9)), // W
      played("a", "b", 0, 1, day(7)), // L
      played("a", "b", 0, 0, day(8)), // D
    ];

    expect(teamForm("a", matches, 2)).toEqual(["W", "D"]);
  });

  it("возвращает пустой массив для команды без сыгранных матчей", () => {
    expect(teamForm("a", [scheduled("a", "b")])).toEqual([]);
  });
});
