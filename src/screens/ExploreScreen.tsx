import { useState } from "react";
import { Linking, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { ActionCard, PRIMARY_TONE } from "../components/ActionCard";
import { Text } from "../components/Text";
import { EXPLORE_LABEL } from "../components/TabBar";
import { ScreenHeader } from "../components/ui";
import type { Gloss, Locale } from "../content/types";
import { UperLink, uperUrl } from "../partners/uper";
import { UI } from "../theme";
import { PathwayList } from "./explore/PathwayList";
import { UperCourses } from "./explore/UperCourses";

/**
 * ExploreSection names Explore's parts: online courses, Express Line programmes (university
 * foundation years and study-in-China pathways, usually 3–6 months in China), and the video
 * channel, which is planned and shown as coming soon.
 */
export const ExploreSection = {
  Courses: "courses",
  Express: "express",
} as const;
export type ExploreSection =
  (typeof ExploreSection)[keyof typeof ExploreSection];

const COPY = {
  subtitle: {
    en: "Online classes and study-in-China programmes from our partners.",
    id: "Kelas online dan program kuliah di Tiongkok dari mitra kami.",
  },
  courses: { en: "Courses", id: "Kursus" },
  express: { en: "Express Line", id: "Jalur Ekspres" },
  videos: { en: "Videos · soon", id: "Video · segera" },
  adviceTag: {
    en: "Official partner · UPER Education",
    id: "Mitra resmi · UPER Education",
  },
  adviceTitle: {
    en: "Talk to a study-in-China advisor",
    id: "Konsultasi kuliah di Tiongkok",
  },
  adviceBody: {
    en: "Universities, scholarships, HSK and CSCA, and your application: get advice before you choose a programme.",
    id: "Universitas, beasiswa, HSK dan CSCA, serta pendaftaranmu: konsultasikan sebelum memilih program.",
  },
  adviceCta: { en: "Chat on WhatsApp", id: "Chat lewat WhatsApp" },
} as const satisfies Record<string, Gloss>;

const SECTION_LABEL: Record<ExploreSection, Gloss> = {
  courses: COPY.courses,
  express: COPY.express,
};

/**
 * ExploreScreen is the bottom-bar tab for what lies beyond the lessons. Courses lists UPER
 * Education's live online classes; Express Line gathers intensive programmes that take learners
 * to China. The video channel will be a third section, which keeps the bar at five tabs.
 */
export function ExploreScreen(props: {
  locale: Locale;
  section: ExploreSection;
}) {
  const { locale } = props;
  const [section, setSection] = useState(props.section);
  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={EXPLORE_LABEL[locale]}
        subtitle={COPY.subtitle[locale]}
      />
      <View style={styles.sections}>
        {Object.values(ExploreSection).map((s) => {
          const on = s === section;
          return (
            <Pressable
              key={s}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              onPress={() => setSection(s)}
              style={[styles.section, on && styles.sectionOn]}
            >
              <Text style={[styles.sectionText, on && styles.sectionTextOn]}>
                {SECTION_LABEL[s][locale]}
              </Text>
            </Pressable>
          );
        })}
        <View
          style={styles.section}
          accessibilityRole="tab"
          accessibilityState={{ disabled: true }}
        >
          <Text style={[styles.sectionText, styles.soon]}>
            {COPY.videos[locale]}
          </Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        {section === ExploreSection.Courses && <UperCourses locale={locale} />}
        {section === ExploreSection.Express && (
          <>
            <PathwayList locale={locale} />
            <ActionCard
              tag={COPY.adviceTag[locale]}
              title={COPY.adviceTitle[locale]}
              body={COPY.adviceBody[locale]}
              action={COPY.adviceCta[locale]}
              tone={PRIMARY_TONE}
              onPress={() =>
                void Linking.openURL(uperUrl(UperLink.Advisor, locale))
              }
            />
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: "100%", maxWidth: 640, alignSelf: "center" },
  sections: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 6,
  },
  section: {
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: UI.line,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  sectionOn: { borderColor: UI.primary, backgroundColor: UI.primarySoft },
  sectionText: { fontSize: 13, fontWeight: "700", color: UI.muted },
  sectionTextOn: { color: UI.primaryEdge },
  soon: { opacity: 0.6 },
  body: { padding: 16, paddingTop: 8, paddingBottom: 40 },
});
