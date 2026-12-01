import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MatchList } from "@/components/MatchCard";
import { Section } from "@/components/Section";
import { TeamForm } from "@/components/TeamForm";
import { getMatches, getStandings, getTeamBySlug, getTeamMatches, getTeams } from "@/lib/data";
import { teamForm } from "@/lib/standings";

export function generateStaticParams() {
  return getTeams().map((team) => ({ slug: team.slug }));
}

export async function generateMetadata({ params }: PageProps<"/teams/[slug]">): Promise<Metadata> {
  const team = getTeamBySlug((await params).slug);
  if (!team) notFound();
  return {
    title: team.name,
    description: `${team.name} (${team.city}): место в таблице, форма и ближайшие матчи.`,
  };
}

export default async function TeamPage({ params }: PageProps<"/teams/[slug]">) {
  const team = getTeamBySlug((await params).slug);
  if (!team) notFound();

  const standings = getStandings();
  const place = standings.findIndex((row) => row.team.id === team.id);
  const row = standings[place];
  const upcoming = getTeamMatches(team.id).filter((m) => m.status === "scheduled");

  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">{team.name}</h1>
      <p className="mt-1 text-zinc-600">
        {team.city} · основан в {team.founded} г.
      </p>

      <dl className="mt-4 grid grid-cols-3 gap-3 sm:max-w-md">
        {[
          ["Место", place + 1],
          ["Очки", row.points],
          ["Мячи", `${row.goalsFor}–${row.goalsAgainst}`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-zinc-200 p-3 text-center">
            <dt className="text-xs text-zinc-500">{label}</dt>
            <dd className="text-xl font-bold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <Section title="Форма (5 последних матчей)">
        <TeamForm form={teamForm(team.id, getMatches(), 5)} />
      </Section>

      <Section
        title="Ближайшие матчи"
        link={{ href: `/matches?team=${team.slug}`, label: "Все матчи команды" }}
      >
        <MatchList matches={upcoming.slice(0, 3)} empty="Запланированных матчей нет." />
      </Section>

      <p className="mt-8">
        <Link href="/teams" className="text-emerald-700 hover:underline">
          ← Все команды
        </Link>
      </p>
    </>
  );
}
