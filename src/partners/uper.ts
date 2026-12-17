import type { Gloss, Locale } from '../content/types';

/**
 * UPER_TRACKING tags every link to UPER Education so its side can count learners Mandarin Lines
 * sends. It carries no learner data.
 */
const UPER_TRACKING = 'utm_source=hanyupath&utm_medium=app&utm_campaign=study_line';

/** UPER_WHATSAPP is UPER Education's advisor number, as Hui gave it, in wa.me form. */
const UPER_WHATSAPP = '6281116612062';

/**
 * UperLink names each place a learner can go at UPER Education, Mandarin Lines's official partner
 * for study-in-China advice and live online classes. Enrolment happens on UPER's own pages for
 * now; an API link-up can replace these later without touching the screens.
 */
export const UperLink = {
  Advisor: 'advisor',
  Classes: 'classes',
  CourseAdvice: 'courseAdvice',
} as const;
export type UperLink = (typeof UperLink)[keyof typeof UperLink];

/** WHATSAPP_GREETING is the message pre-filled when a learner opens a chat with UPER's advisors. */
const WHATSAPP_GREETING: Gloss = {
  en: "Hi UPER, I'm learning Chinese on Mandarin Lines and I'd like advice about studying in China.",
  id: 'Halo UPER, saya belajar Mandarin di Mandarin Lines dan ingin konsultasi kuliah di Tiongkok.',
};

/** uperWhatsApp opens a chat with UPER's advisors with the given message filled in. */
export function uperWhatsApp(text: string): string {
  return `https://wa.me/${UPER_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

/** uperUrl is the address a link opens, in the learner's language where UPER's site has one. */
export function uperUrl(link: UperLink, locale: Locale): string {
  if (link === UperLink.Advisor) return uperWhatsApp(WHATSAPP_GREETING[locale]);
  if (link === UperLink.Classes) return `https://uperedu.com/enrollment?lang=${locale}&${UPER_TRACKING}`;
  return `https://uperedu.com/chat?lang=${locale}&${UPER_TRACKING}`;
}
