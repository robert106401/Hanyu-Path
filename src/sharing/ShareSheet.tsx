import { Suspense, use, useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Text } from '../components/Text';
import { Button, ButtonTone } from '../components/ui';
import type { Locale } from '../content/types';
import { canShareImages, copyLink, saveImage, sendToWhatsApp, shareImage, ShareOutcome } from '../share';
import { UI, RADIUS, SPACE } from '../theme';
import { CardFormat, CardStyle, defaultStyle, MAX_NAME, shareLink, ShareKind, type ShareCard } from './card';
import { drawCard } from './render';
import { st, type ShareStringKey } from './strings';
import { SHEET_IN } from '../components/motion';

/** CardImage is a drawn card: the PNG to share and a URL the preview can show. */
type CardImage = { blob: Blob; uri: string } | null;

/** Look is how the learner wants the card drawn: its shape and its style. */
type Look = { format: CardFormat; style: CardStyle };

/** drawn caches each card's images by look and name, so switching back and forth does not redraw. */
const drawn = new WeakMap<ShareCard, Map<string, Promise<CardImage>>>();

/** cardImage draws a card once per look, name and language and keeps the promise for later renders. */
function cardImage(card: ShareCard, look: Look, name: string, locale: Locale): Promise<CardImage> {
  const byKey = drawn.get(card) ?? new Map<string, Promise<CardImage>>();
  drawn.set(card, byKey);
  const key = `${look.format}|${look.style}|${locale}|${name}`;
  const cached = byKey.get(key);
  if (cached) return cached;
  const made = drawCard(card, look.format, look.style, locale, name).then((blob) => (blob ? { blob, uri: URL.createObjectURL(blob) } : null));
  byKey.set(key, made);
  return made;
}

/** caption is the sentence sent along with a card, in the learner's language. */
export function caption(card: ShareCard, locale: Locale): string {
  switch (card.kind) {
    case ShareKind.Unit:
      return st(locale, 'captionUnit', { level: card.unit.level, n: card.number, zh: card.line.zh });
    case ShareKind.Level:
      return st(locale, 'captionLevel', { level: card.level });
    case ShareKind.Streak:
      return st(locale, 'captionStreak', { days: card.days });
    case ShareKind.Invite:
      return st(locale, 'captionInvite');
  }
}

/** NOTICE turns what a share did into the line confirming it; a shared or cancelled share needs no words. */
const NOTICE: Partial<Record<ShareOutcome, ShareStringKey>> = {
  [ShareOutcome.Copied]: 'linkCopied',
  [ShareOutcome.Saved]: 'imageSaved',
};

/**
 * ShareSheet slides up over a celebration with a preview of the learner's card.
 * They pick a tall or square card, may add a nickname, then share the image to
 * any app, send the link to WhatsApp (which shows the preview picture), or copy it.
 */
export function ShareSheet(props: { card: ShareCard; locale: Locale; onShared: () => void; onClose: () => void }) {
  const { card, locale } = props;
  const [look, setLook] = useState<Look>({ format: CardFormat.Story, style: defaultStyle(card) });
  const { format } = look;
  const [typed, setTyped] = useState('');
  // The card redraws with the name once typing ends, not on every key.
  const [name, setName] = useState('');
  const [outcome, setOutcome] = useState<ShareOutcome | null>(null);
  const link = shareLink(card, name);
  const text = caption(card, locale);

  const finish = (result: ShareOutcome) => {
    setOutcome(result);
    if (result !== ShareOutcome.Failed && result !== ShareOutcome.Cancelled) props.onShared();
  };
  const notice = outcome ? NOTICE[outcome] : undefined;

  return (
    <Modal transparent visible animationType="none" onRequestClose={props.onClose}>
      <View style={styles.overlay}>
        <Animated.View entering={FadeIn} style={StyleSheet.absoluteFill}>
          <Pressable accessibilityRole="button" accessibilityLabel={st(locale, 'close')} style={styles.dim} onPress={props.onClose} />
        </Animated.View>
        <Animated.View entering={SHEET_IN} style={styles.sheet}>
          <View style={styles.grab} />
          <View style={styles.titleRow}>
            <Text style={styles.title} accessibilityRole="header">
              {st(locale, 'sheetTitle')}
            </Text>
            <Pressable accessibilityRole="button" onPress={props.onClose} hitSlop={12}>
              <Text style={styles.close}>{st(locale, 'close')}</Text>
            </Pressable>
          </View>
          <Suspense
            fallback={
              <>
                <Preview format={format} label={st(locale, 'drawing')} />
                <Button label={st(locale, 'shareImage')} disabled onPress={() => undefined} />
              </>
            }
          >
            <CardActions
              promise={cardImage(card, look, name, locale)}
              format={format}
              locale={locale}
              onShare={async (image) => finish(await shareImage(image, text, link))}
              onSave={(image) => finish(saveImage(image))}
            />
          </Suspense>
          <View style={styles.row}>
            <Segment
              options={[CardStyle.Proof, CardStyle.Route]}
              value={look.style}
              label={(v) => st(locale, v === CardStyle.Proof ? 'styleProof' : 'styleRoute')}
              onChange={(style) => setLook({ ...look, style })}
            />
            <Segment
              options={[CardFormat.Story, CardFormat.Square]}
              value={format}
              label={(v) => st(locale, v === CardFormat.Story ? 'formatStory' : 'formatSquare')}
              onChange={(f) => setLook({ ...look, format: f })}
            />
          </View>
          <Text style={styles.label}>{st(locale, 'nameLabel')}</Text>
          <TextInput
            value={typed}
            onChangeText={setTyped}
            onEndEditing={() => setName(typed)}
            onBlur={() => setName(typed)}
            onSubmitEditing={() => setName(typed)}
            maxLength={MAX_NAME}
            placeholder={st(locale, 'namePlaceholder')}
            placeholderTextColor={UI.muted}
            style={styles.input}
            autoCorrect={false}
          />
          <View style={styles.row}>
            <View style={styles.half}>
              <Button label={st(locale, 'whatsapp')} tone={ButtonTone.Quiet} onPress={() => finish(sendToWhatsApp(text, link))} />
            </View>
            <View style={styles.half}>
              <Button label={st(locale, 'copyLink')} tone={ButtonTone.Quiet} onPress={async () => finish(await copyLink(link))} />
            </View>
          </View>
          <Text style={styles.tip}>{notice ? st(locale, notice) : format === CardFormat.Story ? st(locale, 'storyTip') : ' '}</Text>
        </Animated.View>
      </View>
    </Modal>
  );
}

/** CardActions shows the drawn card and the main button, once the drawing is ready. */
function CardActions(props: {
  promise: Promise<CardImage>;
  format: CardFormat;
  locale: Locale;
  onShare: (image: Blob) => void;
  onSave: (image: Blob) => void;
}) {
  const image = use(props.promise);
  const share = canShareImages();
  return (
    <>
      <Preview format={props.format} uri={image?.uri} />
      {image && (
        <Button
          label={st(props.locale, share ? 'shareImage' : 'saveImage')}
          onPress={() => (share ? props.onShare(image.blob) : props.onSave(image.blob))}
        />
      )}
    </>
  );
}

/** Segment is a two-way switch, used for the card's style and its shape. */
function Segment<T extends string>(props: { options: readonly T[]; value: T; label: (v: T) => string; onChange: (v: T) => void }) {
  return (
    <View style={styles.segment}>
      {props.options.map((v) => (
        <Pressable
          key={v}
          accessibilityRole="button"
          accessibilityState={{ selected: v === props.value }}
          onPress={() => props.onChange(v)}
          style={[styles.segmentItem, v === props.value && styles.segmentOn]}
        >
          <Text style={[styles.segmentText, v === props.value && styles.segmentTextOn]} numberOfLines={1}>
            {props.label(v)}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

/** PREVIEW_HEIGHT is how tall the card preview stands in the sheet, whatever its format. */
const PREVIEW_HEIGHT = 230;

/** Preview shows the card at a fixed height, or a placeholder of the same size while it draws. */
function Preview(props: { format: CardFormat; uri?: string; label?: string }) {
  const ratio = props.format === CardFormat.Story ? 9 / 16 : 1;
  const frame = { height: PREVIEW_HEIGHT, width: PREVIEW_HEIGHT * ratio };
  return (
    <View style={styles.previewSlot}>
      {props.uri ? (
        <Image source={{ uri: props.uri }} style={[styles.preview, frame]} accessibilityIgnoresInvertColors />
      ) : (
        <View style={[styles.preview, styles.placeholder, frame]}>
          <Text style={styles.placeholderText}>{props.label ?? ''}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  dim: { flex: 1, backgroundColor: 'rgba(34,33,42,0.42)' },
  sheet: {
    backgroundColor: UI.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: SPACE.xl,
    paddingTop: 10,
    paddingBottom: 14,
    gap: SPACE.sm,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
  },
  grab: { width: 40, height: 5, borderRadius: 3, backgroundColor: UI.lineEdge, alignSelf: 'center', marginBottom: SPACE.xxs },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 17, fontWeight: '800', color: UI.ink },
  close: { fontSize: 14, fontWeight: '700', color: UI.muted },
  previewSlot: { height: PREVIEW_HEIGHT, alignItems: 'center', justifyContent: 'center', marginVertical: SPACE.xxs },
  preview: { borderRadius: RADIUS.md, borderWidth: 1, borderColor: UI.line, backgroundColor: UI.surface, shadowColor: '#000', shadowOpacity: 0.16, shadowRadius: 14, shadowOffset: { width: 0, height: 6 } },
  placeholder: { alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: UI.line },
  placeholderText: { fontSize: 12, color: UI.muted, textAlign: 'center', paddingHorizontal: SPACE.sm },
  segment: { flex: 1, flexDirection: 'row', backgroundColor: UI.locked, borderRadius: 10, padding: 3 },
  segmentItem: { flex: 1, alignItems: 'center', paddingVertical: 7, borderRadius: RADIUS.sm },
  segmentOn: { backgroundColor: UI.surface },
  segmentText: { fontSize: 13, fontWeight: '700', color: UI.muted },
  segmentTextOn: { color: UI.ink },
  label: { fontSize: 13, fontWeight: '700', color: UI.muted, marginTop: SPACE.xxs },
  input: {
    borderWidth: 1.5,
    borderColor: UI.line,
    borderRadius: RADIUS.md,
    backgroundColor: UI.surface,
    paddingHorizontal: SPACE.md,
    paddingVertical: 9,
    fontSize: 15,
    color: UI.ink,
  },
  row: { flexDirection: 'row', gap: 10 },
  half: { flex: 1 },
  tip: { fontSize: 12, lineHeight: 17, color: UI.muted, textAlign: 'center', minHeight: 34 },
});
