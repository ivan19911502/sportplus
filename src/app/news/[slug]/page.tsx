import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNews, getNewsBySlug } from "@/lib/data";
import { formatNewsDate } from "@/lib/format";

export function generateStaticParams() {
  return getNews().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const item = getNewsBySlug((await params).slug);
  if (!item) notFound();
  return { title: item.title, description: item.excerpt };
}

export default async function NewsArticlePage({ params }: PageProps<"/news/[slug]">) {
  const item = getNewsBySlug((await params).slug);
  if (!item) notFound();

  return (
    <article className="max-w-2xl">
      <p className="text-sm text-zinc-500">
        <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
      </p>
      <h1 className="mt-1 text-2xl font-bold leading-tight sm:text-3xl">{item.title}</h1>
      <p className="mt-3 text-lg text-zinc-700">{item.excerpt}</p>
      <div className="mt-4 grid gap-4 leading-relaxed">
        {item.body.split("\n\n").map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-8">
        <Link href="/news" className="text-emerald-700 hover:underline">
          ← Все новости
        </Link>
      </p>
    </article>
  );
}
