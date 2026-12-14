/** ShareOutcome says what happened to a share, so the screen can confirm a copy or a saved image. */
export const ShareOutcome = { Shared: 'shared', Copied: 'copied', Saved: 'saved', Cancelled: 'cancelled', Failed: 'failed' } as const;
export type ShareOutcome = (typeof ShareOutcome)[keyof typeof ShareOutcome];

/** SHARE_URL is the public site that shared links point friends to. */
export const SHARE_URL = 'https://hanyu-path.pages.dev';
