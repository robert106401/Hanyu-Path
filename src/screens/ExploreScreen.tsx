import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../components/Text';
import { EXPLORE_LABEL } from '../components/TabBar';
import { ScreenHeader } from '../components/ui';
import { STUDY } from '../content/lines';
import type { Gloss, Locale } from '../content/types';
import { UI } from '../theme';
import { PartnerCard } from './lines/PartnerCard';
import { PrepCard } from './lines/PrepCard';

const COPY = {
  subtitle: {
    en: 'Courses and study-in-China help from Hanyu Path’s partners.',
    id: 'Kursus dan bantuan kuliah di Tiongkok dari mitra Hanyu Path.',
  },
  courses: { en: 'Courses', id: 'Kursus' },
  videos: { en: 'Videos · soon', id: 'Video · segera' },
  study: { en: 'Study in China', id: 'Kuliah di Tiongkok' },
} as const satisfies Record<string, Gloss>;

/**
 * ExploreScreen is the bottom-bar tab for what lies beyond the lessons: Chinese foundation
 * programmes gathered from several providers, and UPER Education's advice and live classes.
 * The video channel will join as a second section here, which keeps the bar at five tabs.
 */
export function ExploreScreen(props: { completed: readonly string[]; locale: Locale }) {
  const { locale } = props;
  return (
    <View style={styles.screen}>
      <ScreenHeader title={EXPLORE_LABEL[locale]} subtitle={COPY.subtitle[locale]} />
      <View style={styles.sections}>
        <View style={[styles.section, styles.sectionOn]} accessibilityRole="tab" accessibilityState={{ selected: true }}>
          <Text style={styles.sectionTextOn}>{COPY.courses[locale]}</Text>
        </View>
        <View style={styles.section} accessibilityRole="tab" accessibilityState={{ disabled: true }}>
          <Text style={styles.sectionText}>{COPY.videos[locale]}</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.group}>{COPY.study[locale]}</Text>
        <PrepCard line={STUDY} locale={locale} />
        <PartnerCard line={STUDY} completed={props.completed} locale={locale} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  sections: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingBottom: 6 },
  section: { borderRadius: 999, borderWidth: 1.5, borderColor: UI.line, paddingHorizontal: 14, paddingVertical: 6 },
  sectionOn: { borderColor: UI.primary, backgroundColor: UI.primarySoft },
  sectionText: { fontSize: 13, fontWeight: '700', color: UI.muted, opacity: 0.7 },
  sectionTextOn: { fontSize: 13, fontWeight: '700', color: UI.primaryEdge },
  body: { padding: 16, paddingTop: 8, gap: 4, paddingBottom: 40 },
  group: { fontSize: 13, fontWeight: '800', color: UI.muted, letterSpacing: 0.3, marginTop: 4 },
});
