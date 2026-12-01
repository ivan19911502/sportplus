import type { Metadata } from "next";
import { NewsList } from "@/components/NewsCard";
import { getNews } from "@/lib/data";

export const metadata: Metadata = {
  title: "Новости",
  description: "Новости городской футбольной лиги: анонсы туров, итоги матчей, события клубов.",
};

export default function NewsPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold sm:text-3xl">Новости</h1>
      <NewsList items={getNews()} />
    </>
  );
}
