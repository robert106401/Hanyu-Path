/**
 * d1.ts is the slice of Cloudflare's D1 database binding that our Pages Functions use, typed here
 * so the functions need no Cloudflare type package. The database is mandarinlines-stats, bound to
 * the Pages project as STATS.
 */

/** D1Result is what a query returns: its rows. */
export type D1Result<T> = { results: T[] };

/** D1Statement is a prepared query, with or without its values bound. */
export interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<unknown>;
  all<T>(): Promise<D1Result<T>>;
}

/** D1 is the database: prepare one query, or run several in one round trip with batch. */
export interface D1 {
  prepare(sql: string): D1Statement;
  batch<T>(statements: D1Statement[]): Promise<D1Result<T>[]>;
}
