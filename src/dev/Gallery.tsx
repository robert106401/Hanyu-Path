import { ScrollView, View } from 'react-native';
import { WordPicture } from '../components/pictures';
import { WORDS, type WordId } from '../content/words';
import { Text } from '../components/Text';
import { CelebrationScreen } from '../screens/CelebrationScreen';
import { COURSE } from '../content/course';
import { BADGES, type Moment } from '../state/achievements';
import { freshProgress } from '../state/progress';
import { BadgeSeal, Medal, Trophy, levelTone } from '../celebration/art';
import { BadgeTone } from '../state/achievements';
import type { HskLevel } from '../content/types';

/** Awards lays out medals, cups and seals for review. */
function Awards() {
  const levels: HskLevel[] = [1, 2, 3, 4];
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 18, padding: 16, backgroundColor: '#fff', alignItems: 'flex-end', width: 700 }}>
      {levels.map((l) => <Medal key={'m' + l} emblem={['你', '家', '学', '工'][l - 1]} tone={levelTone(l)} size={80} />)}
      <Medal emblem="锁" tone={levelTone(1)} size={80} locked />
      {levels.map((l) => <Trophy key={'t' + l} level={l} size={80} />)}
      <Trophy level={1} size={80} locked />
      {(Object.values(BadgeTone) as BadgeTone[]).map((t, i) => <BadgeSeal key={t} glyph={['始', '火', '字', '满'][i]} tone={t} size={72} />)}
      <BadgeSeal glyph="早" tone={BadgeTone.Gold} size={72} locked />
    </View>
  );
}

/** Gallery lays out word pictures in a grid so artwork can be reviewed side by side. */
export function Gallery() {
  const q = new URLSearchParams(window.location.search).get('gallery') ?? '';
  if (q === 'awards') return <Awards />;
  if (q.startsWith('celebrate-')) return <Celebrate kind={q.slice(10)} />;
  const all = Object.keys(WORDS) as WordId[];
  const [from, to] = q.startsWith('r') ? q.slice(1).split('-').map(Number) : [0, 0];
  const ids = q.startsWith('r') ? all.slice(from, to) : q === 'all' ? all : q.startsWith('every') ? all.filter((_, i) => i % Number(q.slice(5)) === 0) : (q.split(',') as WordId[]);
  return (
    <ScrollView contentContainerStyle={{ flexDirection: 'row', flexWrap: 'wrap', padding: 8, gap: 8, backgroundColor: '#fff' }}>
      {ids.map((id) => (
        <View key={id} style={{ width: 168, height: 140, alignItems: 'center' }}>
          <WordPicture word={id} width={160} />
          <Text style={{ fontSize: 11 }}>{id} {WORDS[id]?.hanzi}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const PROGRESS = freshProgress('en');

/** Celebrate shows one celebration moment on its own for screenshots. */
function Celebrate(props: { kind: string }) {
  const moments: Record<string, Moment> = {
    unit: { kind: 'unit', unit: COURSE[0] },
    hsk: { kind: 'hsk', level: 1, byTest: false },
    level: { kind: 'levelUp', level: 4 },
    badges: { kind: 'badges', badges: BADGES.slice(0, 2) },
    streak: { kind: 'streak', days: 7 },
  };
  return <CelebrationScreen moments={[moments[props.kind]]} progress={PROGRESS} onShared={() => {}} onDone={() => {}} />;
}
