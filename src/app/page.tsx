import { LEAGUE_DESCRIPTION, LEAGUE_NAME } from "@/lib/site";

export default function HomePage() {
  return (
    <section>
      <h1 className="text-2xl font-bold sm:text-3xl">{LEAGUE_NAME}</h1>
      <p className="mt-2 text-zinc-600">{LEAGUE_DESCRIPTION}</p>
    </section>
  );
}
