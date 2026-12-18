import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { MenuGroup, MenuRow } from '../../components/MenuList';
import { showIntrosAgain } from '../../state/introsSeen';
import { Text } from '../../components/Text';
import type { Gloss, Locale } from '../../content/types';
import type { Moment } from '../../state/achievements';
import type { Progress } from '../../state/progress';
import { dayLater, presetProgress, relockTestTools, sampleMoments, TestPreset } from '../../state/testTools';
import { UI, RADIUS, SPACE } from '../../theme';

/** TOOLS_COPY is the wording of the testing tools page; testers read it in either language. */
const TOOLS_COPY = {
  title: { en: 'Testing tools', id: 'Alat uji coba' },
  subtitle: {
    en: 'For trying the app. Everything here changes this device only.',
    id: 'Untuk mencoba aplikasi. Semua di sini hanya mengubah perangkat ini.',
  },
  progress: { en: 'Progress', id: 'Kemajuan' },
  signedIn: {
    en: 'Sign out to use these: while signed in, changes would sync to your account.',
    id: 'Keluar dari akun untuk memakainya: saat masuk, perubahan akan tersinkron ke akunmu.',
  },
  hsk1Done: { en: 'Just finished HSK 1', id: 'Baru selesai HSK 1' },
  hsk1DoneHint: { en: 'All HSK 1 lessons done, words in review', id: 'Semua pelajaran HSK 1 selesai, kata masuk ulasan' },
  hsk3Half: { en: 'Halfway through HSK 3', id: 'Setengah jalan HSK 3' },
  hsk3HalfHint: { en: 'HSK 1–2 done, first half of HSK 3', id: 'HSK 1–2 selesai, separuh pertama HSK 3' },
  allOpen: { en: 'Open every lesson', id: 'Buka semua pelajaran' },
  allOpenHint: { en: 'Counts all HSK units as tested out', id: 'Semua unit HSK dianggap lulus tes' },
  nextDay: { en: 'Move to the next day', id: 'Maju ke hari berikutnya' },
  nextDayHint: { en: 'Streak and daily review act as if a day passed', id: 'Rangkaian dan ulasan harian seolah sehari berlalu' },
  screens: { en: 'Screens', id: 'Layar' },
  celebrations: { en: 'Play every celebration', id: 'Putar semua perayaan' },
  celebrationsHint: { en: 'Unit, HSK level, level up, badges, streak', id: 'Unit, level HSK, naik level, lencana, rangkaian' },
  intros: { en: 'Show page intros again', id: 'Tampilkan lagi pengantar halaman' },
  introsHint: { en: 'The cards that explain each tab on first visit', id: 'Kartu penjelasan tiap tab saat pertama dibuka' },
  reset: { en: 'Start over', id: 'Mulai dari awal' },
  resetHint: { en: 'Clear this device and replay the first run', id: 'Hapus data di perangkat ini dan ulangi dari awal' },
  hide: { en: 'Hide testing tools', id: 'Sembunyikan alat uji coba' },
  hideHint: { en: 'Tap the Mandarin Lines name 3 times to bring them back', id: 'Ketuk nama Mandarin Lines 3 kali untuk memunculkannya lagi' },
  done: { en: 'Done: {what}', id: 'Selesai: {what}' },
} satisfies Record<string, Gloss>;

/** TESTING_TITLE names the testing tools page, shown in Me's top row. */
export const TESTING_TITLE = TOOLS_COPY.title;

/** PRESET_ROWS lists the progress presets with their names and hints. */
const PRESET_ROWS = [
  { preset: TestPreset.Hsk1Done, title: 'hsk1Done', hint: 'hsk1DoneHint' },
  { preset: TestPreset.Hsk3Half, title: 'hsk3Half', hint: 'hsk3HalfHint' },
  { preset: TestPreset.AllOpen, title: 'allOpen', hint: 'allOpenHint' },
] as const;

/**
 * TestTools is the hidden testing page on Me, revealed by tapping the brand signature three times.
 * It jumps progress to a preset, moves a day on, replays celebrations and page intros, and starts
 * the device over. Progress tools are for guests only, so a tester's account is never changed.
 */
export function TestTools(props: {
  progress: Progress;
  signedIn: boolean;
  /** onProgress swaps in the progress a tool built. */
  onProgress: (progress: Progress) => void;
  /** onCelebrate plays celebration screens, then returns home. */
  onCelebrate: (moments: readonly Moment[]) => void;
  /** onStartOver asks to confirm before wiping this device. */
  onStartOver: () => void;
  /** onHidden returns to Me once the tools are hidden again. */
  onHidden: () => void;
}) {
  const { locale } = props.progress;
  const [done, setDone] = useState<string | null>(null);
  const s = (key: keyof typeof TOOLS_COPY) => TOOLS_COPY[key][locale];
  const report = (what: string) => setDone(s('done').replace('{what}', what));
  return (
    <>
      <Text style={styles.note}>{s('subtitle')}</Text>
      {done && (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>{done}</Text>
        </View>
      )}
      <Text style={styles.group}>{s('progress')}</Text>
      {props.signedIn ? (
        <Text style={styles.note}>{s('signedIn')}</Text>
      ) : (
        <MenuGroup>
          {PRESET_ROWS.map((row, i) => (
            <MenuRow
              key={row.preset}
              first={i === 0}
              title={s(row.title)}
              detail={s(row.hint)}
              onPress={() => {
                props.onProgress(presetProgress(props.progress, row.preset, new Date()));
                report(s(row.title));
              }}
            />
          ))}
          <MenuRow
            title={s('nextDay')}
            detail={s('nextDayHint')}
            onPress={() => {
              props.onProgress(dayLater(props.progress));
              report(s('nextDay'));
            }}
          />
        </MenuGroup>
      )}
      <Text style={styles.group}>{s('screens')}</Text>
      <MenuGroup>
        <MenuRow first title={s('celebrations')} detail={s('celebrationsHint')} onPress={() => props.onCelebrate(sampleMoments())} />
        <MenuRow
          title={s('intros')}
          detail={s('introsHint')}
          onPress={() => {
            showIntrosAgain();
            report(s('intros'));
          }}
        />
      </MenuGroup>
      <MenuGroup>
        <MenuRow first title={s('reset')} detail={s('resetHint')} onPress={props.onStartOver} />
        <MenuRow
          title={s('hide')}
          detail={s('hideHint')}
          onPress={() => {
            relockTestTools();
            props.onHidden();
          }}
        />
      </MenuGroup>
    </>
  );
}

const styles = StyleSheet.create({
  group: { fontSize: 13, fontWeight: '700', color: UI.muted, marginBottom: -6, marginLeft: SPACE.xs, textTransform: 'uppercase', letterSpacing: 0.5 },
  note: { fontSize: 14, lineHeight: 20, color: UI.muted, paddingHorizontal: SPACE.xs },
  notice: { padding: SPACE.md, borderRadius: RADIUS.md, backgroundColor: UI.goodSoft },
  noticeText: { fontSize: 14, fontWeight: '600', color: UI.ink },
});
