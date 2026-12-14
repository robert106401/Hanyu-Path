import { useRef, useState } from 'react';
import { Pressable, ScrollView, type LayoutChangeEvent, type ScrollViewInstance, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useThemeStyle, useUiPalette } from '../appearance/store';
import { speakChinese } from '../audio';
import { WordPicture } from '../components/pictures';
import { Text } from '../components/Text';
import { Panda } from '../components/characters';
import { Press3D, useCardShape } from '../components/ui';
import type { LineId } from '../content/lines';
import type { Locale } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { t, type StringKey } from '../i18n';
import { daysUntilDue, dueWords, type Deck } from '../state/srs';
import { COLORS, UI, FONT, ThemeStyle, UI_FONT } from '../theme';
import {
  currentUnit,
  isDue,
  learnedWords,
  searchAll,
  shelfName,
  shelvesOf,
  startingShelf,
  WordFilter,
  type UnitWords,
} from './words/wordShelves';

/**
 * WordsView is everything the learner has picked on the page: which shelf (HSK level or
 * line), the search text, the filter, and which units are expanded.
 */
type WordsView = { shelf: string; query: string; filter: WordFilter; open: ReadonlySet<string> };

/** FILTER_LABELS pairs each filter with its chip label. */
const FILTER_LABELS: readonly { filter: WordFilter; label: StringKey }[] = [
  { filter: WordFilter.All, label: 'filterAll' },
  { filter: WordFilter.Learned, label: 'filterLearned' },
  { filter: WordFilter.Due, label: 'filterDue' },
];

/**
 * WordBlock is one collapsible block of the list: a unit on a shelf, or one shelf's matches
 * when searching. words is all of its words; shown is what the filter leaves.
 */
type WordBlock = { id: string; tag: string; title: string; words: readonly WordId[]; learned: number; shown: readonly WordId[] };

/**
 * WordsScreen is the learner's word bank. Words are shelved by HSK level and by line (daily
 * life, work), then grouped into collapsible unit blocks, so a 2,000-word course reads as a
 * short list of units. A search box finds any word by hanzi, pinyin or meaning on every shelf,
 * and a filter narrows to learned words or the ones due for review.
 */
export function WordsScreen(props: { completed: readonly string[]; line: LineId; deck: Deck; locale: Locale; onReview: () => void }) {
  const { locale, deck } = props;
  const learned = learnedWords(props.completed);
  const shelves = shelvesOf(learned);
  const [view, setView] = useState<WordsView>(() => {
    const shelf = startingShelf(props.completed, props.line);
    const unit = currentUnit(shelves.find((s) => s.key === shelf)?.units ?? [], props.completed);
    return { shelf, query: '', filter: WordFilter.All, open: new Set(unit ? [unit] : []) };
  });
  const now = new Date();
  const due = dueWords(deck, now).length;
  const shelf = shelves.find((s) => s.key === view.shelf) ?? shelves[0];
  const searching = view.query.trim() !== '';
  // The shelf row scrolls sideways on a phone; bring the picked shelf into view once it is laid out.
  const shelfRow = useRef<ScrollViewInstance>(null);
  const revealShelf = (e: LayoutChangeEvent) => shelfRow.current?.scrollTo({ x: Math.max(0, e.nativeEvent.layout.x - CONTENT_PAD), animated: false });

  const keep = (w: WordId): boolean => {
    if (view.filter === WordFilter.Learned) return learned.has(w);
    if (view.filter === WordFilter.Due) return isDue(deck, w, now);
    return true;
  };
  const pool: readonly { id: string; tag: string; title: string; words: readonly WordId[] }[] = searching
    ? searchAll(view.query, locale).map((m) => ({ id: m.key, tag: '', title: shelfName(m.shelf, locale), words: m.words }))
    : shelf.units.map((u: UnitWords) => ({ id: u.unit.id, tag: u.label[locale], title: u.unit.title[locale], words: u.words }));
  const poolWords = pool.flatMap((b) => b.words);
  const counts: Record<WordFilter, number> = {
    [WordFilter.All]: poolWords.length,
    [WordFilter.Learned]: poolWords.filter((w) => learned.has(w)).length,
    [WordFilter.Due]: poolWords.filter((w) => isDue(deck, w, now)).length,
  };
  const blocks: WordBlock[] = pool
    .map((b) => ({ ...b, learned: b.words.filter((w) => learned.has(w)).length, shown: b.words.filter(keep) }))
    .filter((b) => b.shown.length > 0);
  // A search or the due filter shows a short, chosen set, so every block opens; otherwise the learner decides.
  const expandAll = searching || view.filter === WordFilter.Due;

  const pickShelf = (key: string) => {
    const unit = currentUnit(shelves.find((s) => s.key === key)?.units ?? [], props.completed);
    setView({ ...view, shelf: key, open: new Set(unit ? [unit] : []) });
  };
  const toggleUnit = (id: string) => {
    const open = new Set(view.open);
    if (!open.delete(id)) open.add(id);
    setView({ ...view, open });
  };

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.body} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {learned.size > 0 && <ReviewStrip due={due} locale={locale} onReview={props.onReview} />}
        <ScrollView ref={shelfRow} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.shelves}>
          {shelves.map((s) => (
            <ShelfTab
              key={s.key}
              name={shelfName(s.shelf, locale)}
              learned={s.learned}
              total={s.total}
              on={!searching && s.key === shelf.key}
              onPress={() => pickShelf(s.key)}
              onLayout={s.key === shelf.key ? revealShelf : undefined}
            />
          ))}
        </ScrollView>
        <SearchBox query={view.query} locale={locale} onChange={(query) => setView({ ...view, query })} />
        <View style={styles.filters}>
          {FILTER_LABELS.map((f) => (
            <FilterChip
              key={f.filter}
              label={t(locale, f.label)}
              count={counts[f.filter]}
              on={view.filter === f.filter}
              onPress={() => setView({ ...view, filter: f.filter })}
            />
          ))}
        </View>
        {blocks.length === 0 && (
          <Text style={styles.empty}>{t(locale, view.filter === WordFilter.Due && !searching ? 'noWordsDue' : 'noWordsMatch')}</Text>
        )}
        {blocks.map((b) => (
          <UnitBlock
            key={b.id}
            item={b}
            open={expandAll || view.open.has(b.id)}
            learnedSet={learned}
            deck={deck}
            now={now}
            locale={locale}
            onToggle={expandAll ? undefined : () => toggleUnit(b.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

/** ReviewStrip is the one-line daily review bar: how many words are due and the button to start. */
function ReviewStrip(props: { due: number; locale: Locale; onReview: () => void }) {
  const refined = useThemeStyle() === ThemeStyle.Refined;
  const done = props.due === 0;
  return (
    <View style={[styles.review, useCardShape(), done && !refined && styles.reviewDone]}>
      {refined ? <ReviewIcon done={done} /> : <Panda size={44} mood={done ? 'cheer' : 'happy'} />}
      <View style={styles.reviewText}>
        <Text style={styles.reviewTitle}>{t(props.locale, 'reviewDue')}</Text>
        <Text style={styles.reviewHint} numberOfLines={1}>
          {done ? t(props.locale, 'allCaughtUp') : `${props.due} ${t(props.locale, 'wordsDue')}`}
        </Text>
      </View>
      {!done && (
        <Press3D label={t(props.locale, 'startReview')} onPress={props.onReview} bg={UI.primary} edge={UI.primaryEdge}>
          <Text style={styles.reviewButton}>{t(props.locale, 'startReview')}</Text>
        </Press3D>
      )}
    </View>
  );
}

/** ShelfTab is one HSK level or line in the shelf row, with its learned/total word count. */
function ShelfTab(props: { name: string; learned: number; total: number; on: boolean; onPress: () => void; onLayout?: (e: LayoutChangeEvent) => void }) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: props.on }}
      accessibilityLabel={props.name}
      onPress={props.onPress}
      onLayout={props.onLayout}
      style={[styles.shelf, props.on && styles.shelfOn]}
    >
      <Text style={[styles.shelfName, props.on && styles.shelfNameOn]} numberOfLines={1}>
        {props.name}
      </Text>
      <Text style={[styles.shelfCount, props.on && styles.shelfCountOn]}>
        {props.learned}/{props.total}
      </Text>
    </Pressable>
  );
}

/** SearchBox finds words on every shelf; typing replaces the shelf view with the matches. */
function SearchBox(props: { query: string; locale: Locale; onChange: (query: string) => void }) {
  const ui = useUiPalette();
  return (
    <View style={[styles.search, useCardShape()]}>
      <Svg width={16} height={16} viewBox="0 0 24 24">
        <Circle cx={10.5} cy={10.5} r={6.5} stroke={ui.muted} strokeWidth={2.4} fill="none" />
        <Path d="M15.5 15.5L20 20" stroke={ui.muted} strokeWidth={2.4} strokeLinecap="round" />
      </Svg>
      <TextInput
        value={props.query}
        onChangeText={props.onChange}
        placeholder={t(props.locale, 'searchWords')}
        placeholderTextColor={ui.muted}
        autoCorrect={false}
        autoCapitalize="none"
        style={styles.searchInput}
      />
      {props.query !== '' && (
        <Pressable accessibilityRole="button" accessibilityLabel={t(props.locale, 'clearSearch')} onPress={() => props.onChange('')} hitSlop={10}>
          <Svg width={16} height={16} viewBox="0 0 24 24">
            <Circle cx={12} cy={12} r={10} fill={ui.lineEdge} />
            <Path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" />
          </Svg>
        </Pressable>
      )}
    </View>
  );
}

/** FilterChip is one of the All / Learned / Due chips, with how many words it would show. */
function FilterChip(props: { label: string; count: number; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: props.on }}
      accessibilityLabel={props.label}
      onPress={props.onPress}
      style={[styles.filter, props.on && styles.filterOn]}
    >
      <Text style={[styles.filterText, props.on && styles.filterTextOn]}>{props.label}</Text>
      <Text style={[styles.filterCount, props.on && styles.filterTextOn]}>{props.count}</Text>
    </Pressable>
  );
}

/**
 * UnitBlock is one block on the Words page (a unit, or a shelf's search matches): a header with its tag, title and learned
 * count over a thin progress bar, and, when open, the unit's word cards.
 * Without onToggle the block is fixed open (search and due views).
 */
function UnitBlock(props: {
  item: WordBlock;
  open: boolean;
  learnedSet: ReadonlySet<WordId>;
  deck: Deck;
  now: Date;
  locale: Locale;
  onToggle?: () => void;
}) {
  const { item, locale } = props;
  const words = item.words;
  const ui = useUiPalette();
  const shape = useCardShape();
  const width = Math.min(useWindowDimensions().width, 640) - CONTENT_PAD * 2 - (BLOCK_PAD + BLOCK_BORDER) * 2;
  const columns = width >= 460 ? 4 : 3;
  const cell = { width: (width - GRID_GAP * (columns - 1)) / columns };
  const started = item.learned > 0;
  return (
    <View style={[styles.block, shape]}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: props.open }}
        accessibilityLabel={item.title}
        disabled={!props.onToggle}
        onPress={props.onToggle}
        style={styles.blockHead}
      >
        <View style={styles.blockTitles}>
          <View style={styles.blockTitleRow}>
            {item.tag !== '' && <Text style={[styles.blockTag, !started && styles.mutedInk]}>{item.tag}</Text>}
            <Text style={[styles.blockTitle, !started && styles.mutedInk]} numberOfLines={1}>
              {item.title}
            </Text>
          </View>
          <View style={styles.blockTrack}>
            <View style={[styles.blockFill, { width: `${(item.learned / words.length) * 100}%` }]} />
          </View>
        </View>
        <Text style={styles.blockCount}>
          {item.learned}/{words.length}
        </Text>
        {props.onToggle && (
          <Svg width={14} height={14} viewBox="0 0 24 24" style={props.open ? styles.chevronOpen : undefined}>
            <Path d="M9 5l7 7-7 7" stroke={ui.muted} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        )}
      </Pressable>
      {props.open && (
        <View style={styles.grid}>
          {item.shown.map((id) => (
            <WordCard
              key={id}
              id={id}
              open={props.learnedSet.has(id)}
              days={props.deck[id] ? daysUntilDue(props.deck[id], props.now) : undefined}
              locale={locale}
              style={cell}
            />
          ))}
        </View>
      )}
    </View>
  );
}

/** WordCard is one word: picture, pinyin, hanzi and meaning; learned words play their sound when tapped. */
function WordCard(props: { id: WordId; open: boolean; days?: number; locale: Locale; style: object }) {
  const w = getWord(props.id);
  return (
    <Press3D label={w.hanzi} disabled={!props.open} onPress={() => speakChinese(w.hanzi)} bg={UI.surface} edge={UI.line} style={props.style}>
      <View style={!props.open && styles.locked}>
        <View style={styles.art}>
          <WordPicture word={props.id} width={76} />
          <View style={styles.corner}>{props.open ? <SoundIcon /> : <LockIcon />}</View>
          {w.scene && (
            <View style={styles.sceneTag}>
              <Text style={styles.sceneText}>{t(props.locale, 'sceneWord')}</Text>
            </View>
          )}
        </View>
        <View style={styles.card}>
          <Text style={styles.pinyin} numberOfLines={1}>
            {w.pinyin}
          </Text>
          <Text style={styles.hanzi} numberOfLines={1}>
            {w.hanzi}
          </Text>
          <Text style={styles.meaning} numberOfLines={1}>
            {w.gloss[props.locale]}
          </Text>
        </View>
        {props.days !== undefined && <DueTag days={props.days} locale={props.locale} />}
      </View>
    </Press3D>
  );
}

/** DueTag is the card's footer strip saying when a word comes up for review next: now, or in N days. */
function DueTag(props: { days: number; locale: Locale }) {
  const now = props.days === 0;
  return (
    <View style={[styles.due, now && styles.dueNow]}>
      <View style={[styles.dueDot, { backgroundColor: now ? COLORS.sky : COLORS.jade }]} />
      <Text style={[styles.dueText, now && styles.dueNowText]}>
        {now ? t(props.locale, 'dueNow') : `${props.days} ${t(props.locale, 'dayShort')}`}
      </Text>
    </View>
  );
}

/** SoundIcon hints that a learned word card plays its sound when tapped. */
function SoundIcon() {
  return (
    <Svg width={12} height={12} viewBox="0 0 24 24">
      <Path d="M3 9v6h4l5 4V5L7 9H3z" fill={COLORS.sky} />
      <Path d="M16 8.5a5 5 0 0 1 0 7" stroke={COLORS.sky} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </Svg>
  );
}

/** LockIcon marks a word whose lesson is not finished yet. */
function LockIcon() {
  const ui = useUiPalette();
  return (
    <Svg width={11} height={11} viewBox="0 0 24 24">
      <Path d="M7 10V7a5 5 0 0 1 10 0v3" stroke={ui.muted} strokeWidth={3} fill="none" />
      <Path d="M5 10h14v11H5z" fill={ui.muted} />
    </Svg>
  );
}

/** ReviewIcon is the refined look's mark for the daily review bar: a loop arrow, or a tick when caught up. */
function ReviewIcon(props: { done: boolean }) {
  const ui = useUiPalette();
  const ink = props.done ? ui.primaryEdge : COLORS.skyEdge;
  return (
    <View style={[styles.reviewIcon, { backgroundColor: props.done ? ui.primarySoft : ui.skySoft }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24">
        {props.done ? (
          <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={ink} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <Path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4.5h-4.5" stroke={ink} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </Svg>
    </View>
  );
}

const CONTENT_PAD = 16;
const BLOCK_PAD = 10;
const GRID_GAP = 8;
/** BLOCK_BORDER is the unit block's side border (the playful width; the refined hairline is thinner). */
const BLOCK_BORDER = 2;

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  body: { flex: 1 },
  content: { padding: CONTENT_PAD, paddingTop: 12, gap: 10 },
  review: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: UI.surface,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: UI.line,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  reviewDone: { backgroundColor: UI.goodSoft },
  reviewText: { flex: 1 },
  reviewTitle: { fontSize: 15, fontWeight: '900' },
  reviewHint: { fontSize: 13, fontWeight: '700', color: UI.muted },
  reviewIcon: { width: 40, height: 40, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  reviewButton: { color: '#fff', fontSize: 14, fontWeight: '900', paddingHorizontal: 14, paddingVertical: 8 },
  shelves: { gap: 6, paddingVertical: 2 },
  shelf: {
    minWidth: 68,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  shelfOn: { backgroundColor: UI.ink, borderColor: UI.ink },
  shelfName: { fontSize: 14, fontWeight: '900' },
  shelfNameOn: { color: UI.surface },
  shelfCount: { fontSize: 11, fontWeight: '700', color: UI.muted },
  shelfCountOn: { color: UI.surface, opacity: 0.75 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: UI.surface,
    borderWidth: 2,
    borderBottomWidth: 2,
    borderColor: UI.line,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
  },
  searchInput: { flex: 1, backgroundColor: 'transparent', fontFamily: UI_FONT, fontSize: 15, color: UI.ink, outlineWidth: 0, outlineColor: 'transparent', minWidth: 0, height: '100%' },
  filters: { flexDirection: 'row', gap: 6 },
  filter: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5, backgroundColor: UI.locked },
  filterOn: { backgroundColor: UI.primarySoft },
  filterText: { fontSize: 13, fontWeight: '800', color: UI.muted },
  filterCount: { fontSize: 12, fontWeight: '700', color: UI.muted, opacity: 0.8 },
  filterTextOn: { color: UI.primaryEdge, opacity: 1 },
  empty: { textAlign: 'center', color: UI.muted, fontSize: 14, fontWeight: '700', paddingVertical: 24 },
  block: { backgroundColor: UI.surface, borderWidth: BLOCK_BORDER, borderBottomWidth: 4, borderColor: UI.line, borderRadius: 16, overflow: 'hidden' },
  blockHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 12 },
  blockTitles: { flex: 1, gap: 7 },
  blockTitleRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  blockTag: { fontSize: 12, fontWeight: '900', color: UI.primary },
  blockTitle: { flexShrink: 1, fontSize: 15, fontWeight: '800' },
  mutedInk: { color: UI.muted },
  blockTrack: { height: 4, borderRadius: 2, backgroundColor: UI.line, overflow: 'hidden' },
  blockFill: { height: '100%', borderRadius: 2, backgroundColor: UI.primary },
  blockCount: { fontSize: 12.5, fontWeight: '800', color: UI.muted, minWidth: 38, textAlign: 'right' },
  chevronOpen: { transform: [{ rotate: '90deg' }] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GRID_GAP, padding: BLOCK_PAD, paddingTop: 0 },
  art: { height: 68, alignItems: 'center', justifyContent: 'center', backgroundColor: UI.bg, borderBottomWidth: 1, borderBottomColor: UI.line },
  corner: { position: 'absolute', top: 6, right: 6 },
  sceneTag: { position: 'absolute', top: 5, left: 5, backgroundColor: UI.goldSoft, borderRadius: 6, paddingHorizontal: 5, paddingVertical: 1 },
  sceneText: { fontSize: 9.5, fontWeight: '900', color: UI.goldInk },
  card: { alignItems: 'center', paddingTop: 5, paddingBottom: 7, paddingHorizontal: 4 },
  locked: { opacity: 0.4 },
  pinyin: { fontSize: 11.5, fontWeight: '700', color: UI.primary },
  hanzi: { fontFamily: FONT.hanzi, fontSize: 24, lineHeight: 31, fontWeight: '700' },
  meaning: { fontSize: 11.5, fontWeight: '600', color: UI.muted },
  due: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 3,
    borderTopWidth: 1,
    borderTopColor: UI.line,
  },
  dueNow: { backgroundColor: UI.skySoft },
  dueDot: { width: 6, height: 6, borderRadius: 3 },
  dueText: { fontSize: 11, fontWeight: '800', color: UI.muted },
  dueNowText: { color: COLORS.skyEdge },
});
