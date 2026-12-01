import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Страница не найдена",
  description: "Такой страницы на сайте лиги нет.",
};

export default function NotFound() {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">Страница не найдена</h1>
      <p className="mt-2 text-zinc-600">Возможно, ссылка устарела или в адресе опечатка.</p>
      <p className="mt-4">
        <Link href="/" className="text-emerald-700 hover:underline">
          На главную
        </Link>
      </p>
    </>
  );
}
