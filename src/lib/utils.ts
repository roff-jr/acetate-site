/** Joins class names, dropping falsy values. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** "2027-03-14" → { day: "14", month: "MAR", year: "2027", weekday: "Sun" } */
export function splitDate(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  const fmt = (opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "UTC" }).format(d);
  return {
    day: fmt({ day: "2-digit" }),
    month: fmt({ month: "short" }).toUpperCase(),
    year: fmt({ year: "numeric" }),
    weekday: fmt({ weekday: "short" }),
    full: fmt({ day: "numeric", month: "long", year: "numeric" }),
  };
}
