import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MatchFilterBar } from "./MatchFilterBar";
import { getTeams } from "@/lib/data";

describe("MatchFilterBar", () => {
  afterEach(cleanup);

  it("ссылки статуса сохраняют выбранную команду и отмечают активный фильтр", () => {
    render(<MatchFilterBar filters={{ status: "played", team: "volna" }} teams={getTeams()} />);

    const status = within(screen.getByRole("navigation", { name: "Статус матчей" }));
    expect(status.getByRole("link", { name: "Все" }).getAttribute("href")).toBe(
      "/matches?team=volna",
    );
    expect(status.getByRole("link", { name: "Предстоящие" }).getAttribute("href")).toBe(
      "/matches?status=upcoming&team=volna",
    );
    expect(status.getByRole("link", { name: "Сыгранные" }).getAttribute("aria-current")).toBe(
      "page",
    );
  });

  it("ссылки команд сохраняют статус, «Все команды» сбрасывает команду", () => {
    render(<MatchFilterBar filters={{ status: "upcoming", team: null }} teams={getTeams()} />);

    const teams = within(screen.getByRole("navigation", { name: "Команда" }));
    expect(teams.getByRole("link", { name: "Все команды" }).getAttribute("aria-current")).toBe(
      "page",
    );
    expect(teams.getByRole("link", { name: "Беркут" }).getAttribute("href")).toBe(
      "/matches?status=upcoming&team=berkut",
    );
    expect(teams.getAllByRole("link")).toHaveLength(9);
  });
});
