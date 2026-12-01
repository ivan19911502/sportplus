import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "./SiteHeader";
import { LEAGUE_NAME } from "@/lib/site";

describe("SiteHeader", () => {
  it("показывает название лиги и ссылки навигации", () => {
    render(<SiteHeader />);

    expect(screen.getByText(LEAGUE_NAME)).toBeDefined();

    const nav = screen.getByRole("navigation", { name: "Основная навигация" });
    const links = Array.from(nav.querySelectorAll("a")).map((a) => [
      a.textContent,
      a.getAttribute("href"),
    ]);
    expect(links).toEqual([
      ["Главная", "/"],
      ["Матчи", "/matches"],
      ["Таблица", "/standings"],
      ["Команды", "/teams"],
      ["Новости", "/news"],
    ]);
  });
});
