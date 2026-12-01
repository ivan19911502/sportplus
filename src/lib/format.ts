// Fixed time zone so server render and tests produce the same strings.
const TIME_ZONE = "Europe/Moscow";

const matchDateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: TIME_ZONE,
});

const newsDateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: TIME_ZONE,
});

/** "31 октября, 14:00" */
export function formatMatchDate(iso: string): string {
  return matchDateFormat.format(new Date(iso));
}

/** "28 октября 2026 г." */
export function formatNewsDate(isoDate: string): string {
  return newsDateFormat.format(new Date(`${isoDate}T12:00:00+03:00`));
}
