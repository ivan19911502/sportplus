import type { Metadata } from "next";
import { MatchList } from "@/components/MatchCard";
import { NewsList } from "@/components/NewsCard";
import { Section } from "@/components/Section";
import { StandingsTable } from "@/components/StandingsTable";
import { getNews, getRecentResults, getStandings, getUpcomingMatches } from "@/lib/data";
import { LEAGUE_DESCRIPTION, LEAGUE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: LEAGUE_NAME },
  description: LEAGUE_DESCRIPTION,
};

export default function HomePage() {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">{LEAGUE_NAME}</h1>
      <p className="mt-2 text-zinc-600">{LEAGUE_DESCRIPTION}</p>

      <div className="mt-6 grid gap-x-8 md:grid-cols-2">
        <Section title="Ближайшие матчи" link={{ href: "/matches?status=upcoming", label: "Все матчи" }}>
          <MatchList matches={getUpcomingMatches(3)} empty="Сезон завершён." />
        </Section>
        <Section title="Последние результаты" link={{ href: "/matches?status=played", label: "Все матчи" }}>
          <MatchList matches={getRecentResults(3)} empty="Матчи ещё не сыграны." />
        </Section>
      </div>

      <Section title="Турнирная таблица" link={{ href: "/standings", label: "Вся таблица" }}>
        <StandingsTable rows={getStandings().slice(0, 5)} />
      </Section>

      <Section title="Новости" link={{ href: "/news", label: "Все новости" }}>
        <NewsList items={getNews(3)} />
      </Section>
    </>
  );
}
