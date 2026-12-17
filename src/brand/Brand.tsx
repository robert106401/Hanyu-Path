import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { ClipPath, Defs, G, Path, Rect } from 'react-native-svg';
import { useUiPalette } from '../appearance/store';
import { Text } from '../components/Text';
import { Locale } from '../content/types';
import { t } from '../i18n';
import { UI, SPACE } from '../theme';
import { BRAND_COLORS, ICON_RADIUS, iconTransform, MARK_VIEWBOX, markParts } from './mark';

/** BRAND_NAME is the wordmark. It is the English app name in every language, like any brand. */
export const BRAND_NAME = t(Locale.En, 'appName');

/**
 * BrandIcon is the app icon: the 中-shaped interchange on a dark rounded square. It keeps its own
 * colours in every theme, the same as the icon on the phone's home screen.
 */
export function BrandIcon(props: { size: number }) {
  const clip = `brand-${useId().replace(/:/g, '')}`;
  const at = iconTransform(props.size);
  return (
    <Svg width={props.size} height={props.size} viewBox="0 0 100 100" accessibilityLabel={BRAND_NAME}>
      <Defs>
        <ClipPath id={clip}>
          <Rect width={100} height={100} rx={ICON_RADIUS} />
        </ClipPath>
      </Defs>
      <G clipPath={`url(#${clip})`}>
        <Rect width={100} height={100} fill={BRAND_COLORS.night} />
        <G transform={`translate(${at.x} ${at.y}) scale(${at.scale})`}>
          {markParts(true).map((p, i) =>
            p.kind === 'line' ? (
              <Path key={i} d={p.d} fill="none" stroke={BRAND_COLORS.lines[p.color]} strokeWidth={p.width} strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <Rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r} fill={BRAND_COLORS.night} stroke={BRAND_COLORS.station} strokeWidth={p.width} />
            ),
          )}
        </G>
      </G>
      {/* A faint rim keeps the dark square visible on dark themes. */}
      <Rect x={0.75} y={0.75} width={98.5} height={98.5} rx={ICON_RADIUS - 0.75} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} />
    </Svg>
  );
}

/**
 * BrandSignature is the quiet one-colour mark and name for page footers. It takes the theme's
 * muted ink so it never competes with the page; each line gets a halo in the page colour so the
 * four stay apart in one colour.
 */
export function BrandSignature() {
  const ui = useUiPalette();
  const { x, y, w, h } = MARK_VIEWBOX;
  return (
    <View style={styles.signature}>
      <Svg width={(16 * w) / h} height={16} viewBox={`${x} ${y} ${w} ${h}`}>
        {markParts(false).map((p, i) =>
          p.kind === 'line' ? (
            <G key={i}>
              <Path d={p.d} fill="none" stroke={ui.bg} strokeWidth={p.width + 3.5} strokeLinecap="round" />
              <Path d={p.d} fill="none" stroke={ui.muted} strokeWidth={p.width} strokeLinecap="round" strokeLinejoin="round" />
            </G>
          ) : (
            <Rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r} fill={ui.bg} stroke={ui.muted} strokeWidth={p.width} />
          ),
        )}
      </Svg>
      <Text style={styles.signatureText}>{BRAND_NAME}</Text>
    </View>
  );
}

/**
 * BrandGlyph is the mark in colour without its dark square, for small buttons on light or dark
 * screens (the line map button): the station box takes the theme's ink outline and surface fill.
 */
export function BrandGlyph(props: { size: number }) {
  const ui = useUiPalette();
  const { x, y, w, h } = MARK_VIEWBOX;
  return (
    <Svg width={(props.size * w) / h} height={props.size} viewBox={`${x} ${y} ${w} ${h}`}>
      {markParts(false).map((p, i) =>
        p.kind === 'line' ? (
          <Path key={i} d={p.d} fill="none" stroke={BRAND_COLORS.lines[p.color]} strokeWidth={p.width + 1.5} strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <Rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r} fill={ui.surface} stroke={ui.ink} strokeWidth={p.width + 1} />
        ),
      )}
    </Svg>
  );
}

/** BrandLockup is the icon with the name beside it, for the first screen a new learner sees. */
export function BrandLockup() {
  return (
    <View style={styles.lockup}>
      <BrandIcon size={26} />
      <Text style={styles.lockupText}>{BRAND_NAME}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  signature: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingVertical: 10 },
  signatureText: { fontSize: 12, color: UI.muted },
  lockup: { flexDirection: 'row', alignItems: 'center', gap: SPACE.sm },
  lockupText: { fontSize: 16, fontWeight: '700', color: UI.ink, letterSpacing: -0.2 },
});
