import type { Gloss, Locale } from '../content/types';

/** VideoSeries names the channel's shows: the Lina's Diary drama and short explainers. */
export const VideoSeries = { LinaDiary: 'linaDiary', Basics: 'basics' } as const;
export type VideoSeries = (typeof VideoSeries)[keyof typeof VideoSeries];

/**
 * VideoItem is one video on the Review tab's Videos page. A video recorded once per interface language
 * gives a source per locale, so learners hear it explained in English or Indonesian; a Chinese
 * drama gives the same source for both. Files are served from the site's own video/ folder, with
 * no third-party player, so the page loads where Google and YouTube are blocked.
 */
export type VideoItem = {
  id: string;
  series: VideoSeries;
  title: Gloss;
  summary: Gloss;
  /** seconds is the running time of each language version. */
  seconds: Record<Locale, number>;
  /** portrait is true for 9:16 videos, false for 16:9. */
  portrait: boolean;
  source: Record<Locale, string>;
  poster: Record<Locale, string>;
};

export const SERIES_NAME: Record<VideoSeries, Gloss> = {
  linaDiary: { en: 'Lina’s Diary', id: 'Diari Lina' },
  basics: { en: 'Chinese basics', id: 'Dasar Mandarin' },
};

const same = (path: string): Record<Locale, string> => ({ en: path, id: path });

/** VIDEOS lists the shelf in order: the drama's first episode, then the pinyin explainer. */
export const VIDEOS: readonly VideoItem[] = [
  {
    id: 'lina-e01',
    series: VideoSeries.LinaDiary,
    title: { en: 'Episode 1 · My first Chinese class', id: 'Episode 1 · Kelas Mandarin pertamaku' },
    summary: {
      en: 'Lina bumps into Li Ming on her first day and mistakes him for the teacher. Only HSK 1 unit 1 words.',
      id: 'Lina menabrak Li Ming di hari pertama dan mengira dia guru. Hanya kata HSK 1 unit 1.',
    },
    seconds: { en: 67, id: 67 },
    portrait: true,
    source: same('video/lina-e01.mp4'),
    poster: same('video/lina-e01.jpg'),
  },
  {
    id: 'pinyin-tones',
    series: VideoSeries.Basics,
    title: { en: 'Pinyin: the four tones', id: 'Pinyin: empat nada' },
    summary: {
      en: 'Ms Lin explains pinyin and the four Mandarin tones, in English.',
      id: 'Bu Lin menjelaskan pinyin dan empat nada bahasa Mandarin, dalam bahasa Indonesia.',
    },
    seconds: { en: 165, id: 183 },
    portrait: false,
    source: { en: 'video/pinyin-en.mp4', id: 'video/pinyin-id.mp4' },
    poster: { en: 'video/pinyin-en.jpg', id: 'video/pinyin-id.jpg' },
  },
];

/** runningTime shows a video's length as m:ss. */
export const runningTime = (seconds: number): string => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
