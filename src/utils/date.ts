const DEFAULT_LOCALE = "en-US";

/**
 * Formats a date using Intl.DateTimeFormat with project-friendly defaults.
 */
export function formatDate(value: Date | string | number, options?: Intl.DateTimeFormatOptions, locale: string = DEFAULT_LOCALE): string {
  const date = value instanceof Date ? value : new Date(value);
  return new Intl.DateTimeFormat(locale, options).format(date);
}

/**
 * Produces a human readable relative time string (e.g. "3 minutes ago").
 */
export function timeAgo(value: Date | string | number, locale: string = DEFAULT_LOCALE): string {
  const date = value instanceof Date ? value : new Date(value);
  const diffInMs = date.getTime() - Date.now();

  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

  const divisions: [Intl.RelativeTimeFormatUnit, number][] = [
    ["years", 1000 * 60 * 60 * 24 * 365],
    ["months", 1000 * 60 * 60 * 24 * 30],
    ["weeks", 1000 * 60 * 60 * 24 * 7],
    ["days", 1000 * 60 * 60 * 24],
    ["hours", 1000 * 60 * 60],
    ["minutes", 1000 * 60],
    ["seconds", 1000],
  ];

  for (const [unit, milliseconds] of divisions) {
    if (Math.abs(diffInMs) >= milliseconds || unit === "seconds") {
      const valueRounded = Math.round(diffInMs / milliseconds);
      return formatter.format(valueRounded, unit);
    }
  }

  return formatter.format(0, "seconds");
}

