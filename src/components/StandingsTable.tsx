import Link from "next/link";
import type { StandingRow } from "@/lib/types";

const COLUMNS = [
  { label: "И", title: "Игры" },
  { label: "В", title: "Победы" },
  { label: "Н", title: "Ничьи" },
  { label: "П", title: "Поражения" },
  { label: "Мячи", title: "Забитые – пропущенные" },
  { label: "Р", title: "Разница мячей" },
  { label: "О", title: "Очки" },
];

function signed(n: number): string {
  return n > 0 ? `+${n}` : String(n);
}

/** The table scrolls inside its own container so the page never scrolls sideways. */
export function StandingsTable({ rows }: { rows: StandingRow[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-200">
      <table className="w-full min-w-[560px] border-collapse text-sm sm:text-base">
        <caption className="sr-only">Турнирная таблица</caption>
        <thead className="bg-zinc-100 text-zinc-600">
          <tr>
            <th scope="col" className="px-2 py-2 text-left" title="Место">
              #
            </th>
            <th scope="col" className="px-2 py-2 text-left">
              Команда
            </th>
            {COLUMNS.map((c) => (
              <th key={c.label} scope="col" className="px-2 py-2 text-center" title={c.title}>
                <abbr title={c.title} className="no-underline">
                  {c.label}
                </abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.team.id} className="border-t border-zinc-200 tabular-nums">
              <td className="px-2 py-2 text-zinc-500">{i + 1}</td>
              <th scope="row" className="px-2 py-2 text-left font-medium">
                <Link href={`/teams/${row.team.slug}`} className="hover:underline">
                  {row.team.name}
                </Link>
              </th>
              <td className="px-2 py-2 text-center">{row.played}</td>
              <td className="px-2 py-2 text-center">{row.won}</td>
              <td className="px-2 py-2 text-center">{row.drawn}</td>
              <td className="px-2 py-2 text-center">{row.lost}</td>
              <td className="px-2 py-2 text-center whitespace-nowrap">
                {row.goalsFor}–{row.goalsAgainst}
              </td>
              <td className="px-2 py-2 text-center">{signed(row.goalDiff)}</td>
              <td className="px-2 py-2 text-center font-bold">{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
