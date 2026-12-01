import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { LEAGUE_DESCRIPTION, LEAGUE_NAME } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: `%s — ${LEAGUE_NAME}`,
    default: LEAGUE_NAME,
  },
  description: LEAGUE_DESCRIPTION,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  );
}
