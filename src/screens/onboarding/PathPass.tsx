import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { BRAND_COLORS } from '../../brand/mark';
import { BRAND_NAME, BrandIcon } from '../../brand/Brand';
import { Text } from '../../components/Text';
import { Locale } from '../../content/types';
import { RADIUS, SPACE } from '../../theme';

/** PASS_COPY is the pass's own words: the learner's voice of the slogan, in Chinese and the app language. */
const PASS_COPY = {
  label: { en: 'Path pass', id: 'Kartu jalur' },
  slogan: { en: 'My path, my way.', id: 'Jalurku, pilihanku.' },
} as const;

/**
 * ROUTES are the four lines (HSK, daily life, work, study) as they run across the pass and
 * meet at one interchange: the learner's progress, kept in one place.
 */
const ROUTES: readonly { d: string; stops: readonly (readonly [number, number])[] }[] = [
  { d: 'M-10 28 H150 C200 28 210 70 250 70', stops: [[40, 28], [100, 28]] },
  { d: 'M-10 58 H120 C170 58 200 70 250 70', stops: [[30, 58], [80, 58]] },
  { d: 'M-10 88 H120 C170 88 200 70 250 70', stops: [[55, 88]] },
  { d: 'M-10 118 H150 C200 118 210 70 250 70', stops: [[25, 118], [90, 118]] },
];

/**
 * PathPass is the account step's hero: a dark transit pass where the four lines meet at one
 * station, saying what an account is for (one path, kept safe) in the brand's own picture.
 */
export function PathPass(props: { locale: Locale }) {
  const { locale } = props;
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <BrandIcon size={22} />
        <Text style={styles.brand}>{BRAND_NAME}</Text>
        <Text style={styles.label}>{PASS_COPY.label[locale]}</Text>
      </View>
      <Svg width="100%" height={146} viewBox="0 0 340 146" preserveAspectRatio="xMidYMid meet">
        {ROUTES.map((r, i) => (
          <Path key={`l${i}`} d={r.d} stroke={BRAND_COLORS.lines[i]} strokeWidth={i === 0 ? 6 : 4.5} fill="none" strokeLinecap="round" />
        ))}
        <Path d="M250 70 H350" stroke={BRAND_COLORS.lines[0]} strokeWidth={6} />
        {ROUTES.flatMap((r, i) =>
          r.stops.map(([x, y]) => (
            <Circle key={`s${i}-${x}`} cx={x} cy={y} r={5} fill={BRAND_COLORS.night} stroke={BRAND_COLORS.station} strokeWidth={2.2} />
          )),
        )}
        <Rect x={236} y={50} width={36} height={40} rx={9} fill={BRAND_COLORS.night} stroke={BRAND_COLORS.station} strokeWidth={3} />
        <Circle cx={254} cy={70} r={6} fill={BRAND_COLORS.station} />
      </Svg>
      <View style={styles.foot}>
        <Text style={styles.zh}>我的路，我来走。</Text>
        <Text style={styles.slogan}>{PASS_COPY.slogan[locale]}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: BRAND_COLORS.night, borderRadius: RADIUS.xl, paddingTop: SPACE.lg, paddingBottom: 18, overflow: 'hidden' },
  head: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm, paddingHorizontal: 18 },
  brand: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  label: { marginLeft: 'auto', color: 'rgba(255,255,255,0.55)', fontSize: 11, fontWeight: '600' },
  foot: { paddingHorizontal: 18, gap: SPACE.xxs },
  zh: { color: '#FFFFFF', fontSize: 20, fontWeight: '700', letterSpacing: 1 },
  slogan: { color: 'rgba(255,255,255,0.62)', fontSize: 13 },
});
