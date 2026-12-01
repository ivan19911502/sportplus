import type { Metadata } from "next";
import { StandingsTable } from "@/components/StandingsTable";
import { getStandings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Турнирная таблица",
  description: "Положение команд лиги: игры, победы, ничьи, поражения, мячи и очки.",
};

export default function StandingsPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold sm:text-3xl">Турнирная таблица</h1>
      <StandingsTable rows={getStandings()} />
      <p className="mt-3 text-sm text-zinc-600">
        И — игры, В — победы, Н — ничьи, П — поражения, Р — разница мячей, О — очки. За победу
        начисляется 3 очка, за ничью — 1.
      </p>
    </>
  );
}
