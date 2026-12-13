/** ShareOutcome says what happened to a share, so the screen can confirm a copy to the clipboard. */
export const ShareOutcome = { Shared: 'shared', Copied: 'copied', Failed: 'failed' } as const;
export type ShareOutcome = (typeof ShareOutcome)[keyof typeof ShareOutcome];

/** SHARE_URL is the public link that brag messages point friends to. */
export const SHARE_URL = 'https://hanyu-path.pages.dev';
