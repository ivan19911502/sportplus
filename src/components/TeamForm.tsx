import type { FormResult } from "@/lib/types";

const RESULT = {
  W: { short: "В", label: "Победа", className: "bg-emerald-600" },
  D: { short: "Н", label: "Ничья", className: "bg-zinc-500" },
  L: { short: "П", label: "Поражение", className: "bg-red-600" },
} as const satisfies Record<FormResult, unknown>;

/** Last results, newest first. */
export function TeamForm({ form }: { form: FormResult[] }) {
  if (form.length === 0) {
    return <p className="text-zinc-600">Команда ещё не сыграла ни одного матча.</p>;
  }
  return (
    <ol className="flex gap-2" aria-label="Форма, от последнего матча к более ранним">
      {form.map((r, i) => (
        <li
          key={i}
          title={RESULT[r].label}
          className={`flex h-8 w-8 items-center justify-center rounded font-bold text-white ${RESULT[r].className}`}
        >
          <span aria-hidden="true">{RESULT[r].short}</span>
          <span className="sr-only">{RESULT[r].label}</span>
        </li>
      ))}
    </ol>
  );
}
