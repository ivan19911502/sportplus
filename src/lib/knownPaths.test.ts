import { describe, expect, it } from "vitest";
import { isUnknownDetailPath } from "./knownPaths";

describe("isUnknownDetailPath", () => {
  it("известные команды и новости — не 404", () => {
    expect(isUnknownDetailPath("/teams/berkut")).toBe(false);
    expect(isUnknownDetailPath("/news/start-sezona-2026")).toBe(false);
  });

  it("неизвестный slug команды или новости — 404", () => {
    expect(isUnknownDetailPath("/teams/nope")).toBe(true);
    expect(isUnknownDetailPath("/news/nope")).toBe(true);
  });

  it("закодированный slug декодируется", () => {
    expect(isUnknownDetailPath("/teams/%62erkut")).toBe(false);
    expect(isUnknownDetailPath("/teams/%E0%A4%A")).toBe(true);
  });

  it("прочие пути не трогаем", () => {
    expect(isUnknownDetailPath("/teams")).toBe(false);
    expect(isUnknownDetailPath("/news")).toBe(false);
    expect(isUnknownDetailPath("/matches")).toBe(false);
    expect(isUnknownDetailPath("/teams/berkut/extra")).toBe(false);
  });
});
