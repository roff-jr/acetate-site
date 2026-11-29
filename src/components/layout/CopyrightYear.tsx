/**
 * The copyright year. Isolated into a cached component because Cache
 * Components treats the current time as an unstable value during prerender —
 * this way the year is resolved once at build and the rest of the footer stays
 * fully static.
 */
export async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
