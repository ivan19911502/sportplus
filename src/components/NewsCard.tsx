import Link from "next/link";
import { formatNewsDate } from "@/lib/format";
import type { NewsItem } from "@/lib/types";

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <p className="text-xs text-zinc-500">
        <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
      </p>
      <h3 className="mt-1 text-lg font-semibold leading-snug">
        <Link href={`/news/${item.slug}`} className="hover:underline">
          {item.title}
        </Link>
      </h3>
      <p className="mt-1 text-zinc-700">{item.excerpt}</p>
    </article>
  );
}

export function NewsList({ items }: { items: NewsItem[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li key={item.slug}>
          <NewsCard item={item} />
        </li>
      ))}
    </ul>
  );
}
