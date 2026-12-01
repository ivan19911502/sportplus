import Link from "next/link";
import { getTeamById } from "@/lib/data";
import { formatMatchDate } from "@/lib/format";
import type { Match } from "@/lib/types";

function TeamName({ id, align }: { id: string; align: "left" | "right" }) {
  const team = getTeamById(id);
  if (!team) return <span>—</span>;
  return (
    <Link
      href={`/teams/${team.slug}`}
      className={`min-w-0 break-words font-medium hover:underline ${
        align === "right" ? "text-right" : "text-left"
      }`}
    >
      {team.name}
    </Link>
  );
}

export function MatchCard({ match }: { match: Match }) {
  const played = match.status === "played";
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-3 shadow-sm">
      <p className="text-xs text-zinc-500">
        <time dateTime={match.date}>{formatMatchDate(match.date)}</time>
        {" · "}
        {match.round}-й тур
      </p>
      <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-sm sm:text-base">
        <TeamName id={match.homeTeamId} align="right" />
        <span
          className={`rounded px-2 py-1 text-center font-bold tabular-nums ${
            played ? "bg-emerald-700 text-white" : "bg-zinc-100 text-zinc-600"
          }`}
        >
          {played ? `${match.homeScore} : ${match.awayScore}` : "– : –"}
        </span>
        <TeamName id={match.awayTeamId} align="left" />
      </div>
    </article>
  );
}

export function MatchList({ matches, empty }: { matches: Match[]; empty?: string }) {
  if (matches.length === 0) {
    return <p className="text-zinc-600">{empty ?? "Матчей нет."}</p>;
  }
  return (
    <ul className="grid gap-3">
      {matches.map((m) => (
        <li key={m.id}>
          <MatchCard match={m} />
        </li>
      ))}
    </ul>
  );
}
