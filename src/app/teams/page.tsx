import type { Metadata } from "next";
import Link from "next/link";
import { getTeams } from "@/lib/data";

export const metadata: Metadata = {
  title: "Команды",
  description: "Все восемь команд городской футбольной лиги.",
};

export default function TeamsPage() {
  const teams = [...getTeams()].sort((a, b) => a.name.localeCompare(b.name, "ru"));
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold sm:text-3xl">Команды</h1>
      <ul className="grid gap-3 sm:grid-cols-2">
        {teams.map((team) => (
          <li key={team.id}>
            <Link
              href={`/teams/${team.slug}`}
              className="block rounded-lg border border-zinc-200 bg-white p-4 shadow-sm hover:border-emerald-700"
            >
              <span className="text-lg font-semibold">{team.name}</span>
              <span className="mt-1 block text-sm text-zinc-600">
                {team.city} · основан в {team.founded} г.
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
