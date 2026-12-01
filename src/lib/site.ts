export const LEAGUE_NAME = "Городская футбольная лига";

export const LEAGUE_DESCRIPTION =
  "Матчи, турнирная таблица, команды и новости городской футбольной лиги.";

export type NavItem = {
  href: string;
  label: string;
};

export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/", label: "Главная" },
  { href: "/matches", label: "Матчи" },
  { href: "/standings", label: "Таблица" },
  { href: "/teams", label: "Команды" },
  { href: "/news", label: "Новости" },
];
