import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type TextStyle } from 'react-native';
import { Text } from '../../components/Text';
import { SPACE } from '../../palette';

/**
 * Node is one piece of parsed MathText: plain text, a raised or lowered group, a
 * fraction, a square root or a vector arrow.
 */
type Node =
  | { kind: 'text'; text: string }
  | { kind: 'sup' | 'sub' | 'sqrt' | 'vec'; body: readonly Node[] }
  | { kind: 'frac'; top: readonly Node[]; bottom: readonly Node[] };

const COMMANDS = ['frac', 'sqrt', 'vec'] as const;

/** group reads a `{…}` group (or a single character) starting at `at`, returning its text and where it ends. */
function group(src: string, at: number): { text: string; end: number } {
  if (src[at] !== '{') return { text: src[at] ?? '', end: at + 1 };
  let depth = 0;
  for (let i = at; i < src.length; i++) {
    if (src[i] === '{') depth++;
    if (src[i] === '}') depth--;
    if (depth === 0) return { text: src.slice(at + 1, i), end: i + 1 };
  }
  return { text: src.slice(at + 1), end: src.length };
}

/**
 * parseMath reads the markup of a CSCA text into nodes. Braces that do not follow
 * `^`, `_` or a command are kept as text, so set notation like `{a_n}` prints as written.
 */
export function parseMath(src: string): readonly Node[] {
  const nodes: Node[] = [];
  let text = '';
  const flush = () => {
    if (text) nodes.push({ kind: 'text', text });
    text = '';
  };
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === '^' || c === '_') {
      flush();
      const g = group(src, i + 1);
      nodes.push({ kind: c === '^' ? 'sup' : 'sub', body: parseMath(g.text) });
      i = g.end;
      continue;
    }
    const command = c === '\\' ? COMMANDS.find((k) => src.startsWith(k, i + 1)) : undefined;
    if (!command) {
      text += c;
      i++;
      continue;
    }
    flush();
    const first = group(src, i + 1 + command.length);
    if (command === 'frac') {
      const second = group(src, first.end);
      nodes.push({ kind: 'frac', top: parseMath(first.text), bottom: parseMath(second.text) });
      i = second.end;
      continue;
    }
    nodes.push({ kind: command, body: parseMath(first.text) });
    i = first.end;
  }
  flush();
  return nodes;
}

const HAN = /[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]/;
/** CLOSING marks the punctuation that may not start a line, so it stays with what comes before it. */
const CLOSING = /^[，。、；：！？）》」,.;:!?)\]]/;
/** NUMBER ends in a digit; UNIT is a short unit such as N, kg, m/s or °C that must stay on a number's line. */
const NUMBER = /\d$/;
const UNIT = /^(?:[A-Za-zΩμ°]{1,3}(?:\/[A-Za-z]{1,3})?|%)$/;

/** pieces cuts text into the units a line may break between: each Han character or punctuation mark, each word, each run of spaces. */
const pieces = (text: string): readonly string[] => text.match(/[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]|[^\s\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]+|\s+/g) ?? [];

/** Atom is one laid-out piece with whether a line may break before it. */
type Atom = { key: string; el: ReactNode; breakable: boolean };

type Props = { text: string; size: number; color: string; style?: StyleProp<TextStyle> };

/**
 * MathText shows a question or option of a CSCA paper with its formulas laid out: stacked
 * fractions, raised powers, lowered indices, roots and vector arrows, wrapping like text.
 * A line breaks only where text would: between Han characters or at a space, never between
 * a symbol and its power or index, and never before a comma or closing bracket.
 */
export function MathText(props: Props) {
  return <View style={styles.line}>{groups(atoms(parseMath(props.text), props.size, props.color, props.style))}</View>;
}

/** Inline lays nodes out on one line, for the inside of fractions, roots and powers. */
function Inline(props: { nodes: readonly Node[]; size: number; color: string; style?: StyleProp<TextStyle> }) {
  return <View style={styles.row}>{atoms(props.nodes, props.size, props.color, props.style).map((a) => a.el)}</View>;
}

/** atoms turns nodes into laid-out pieces, marking where a line may break. */
function atoms(nodes: readonly Node[], size: number, color: string, style?: StyleProp<TextStyle>): readonly Atom[] {
  const inner = Math.round(size * 0.82);
  const script = Math.round(size * 0.68);
  const text = [{ fontSize: size, lineHeight: Math.round(size * 1.5), color }, style];
  const out: Atom[] = [];
  // open says the line may break before the next piece: the start, after a space, or after a Han character.
  let open = true;
  // number holds whether the last word was a number, so the unit after it stays on the same line.
  let number = false;
  nodes.forEach((n, k) => {
    if (n.kind === 'text') {
      pieces(n.text).forEach((p, j) => {
        const space = /^\s+$/.test(p);
        const han = HAN.test(p);
        const unit = number && UNIT.test(p);
        if (!space) number = NUMBER.test(p);
        out.push({
          key: `${k}-${j}`,
          el: (
            <Text key={`${k}-${j}`} style={text}>
              {p}
            </Text>
          ),
          breakable: !space && !unit && !CLOSING.test(p) && (open || han),
        });
        open = space || (han && !/[（《「]/.test(p));
      });
      return;
    }
    const el = ((): ReactNode => {
      switch (n.kind) {
        case 'sup':
        case 'sub':
          return (
            <View key={k} style={{ transform: [{ translateY: n.kind === 'sup' ? -size * 0.38 : size * 0.28 }] }}>
              <Inline nodes={n.body} size={script} color={color} style={style} />
            </View>
          );
        case 'frac':
          return (
            <View key={k} style={styles.frac}>
              <Inline nodes={n.top} size={inner} color={color} style={style} />
              <View style={[styles.bar, { backgroundColor: color }]} />
              <Inline nodes={n.bottom} size={inner} color={color} style={style} />
            </View>
          );
        case 'sqrt':
          return (
            <View key={k} style={styles.row}>
              <Text style={text}>√</Text>
              <View style={[styles.radicand, { borderTopColor: color }]}>
                <Inline nodes={n.body} size={size} color={color} style={style} />
              </View>
            </View>
          );
        case 'vec':
          return (
            <View key={k} style={styles.vec}>
              <Text style={[{ fontSize: script, lineHeight: script, color }, style]}>→</Text>
              <Inline nodes={n.body} size={size} color={color} style={style} />
            </View>
          );
      }
    })();
    // Powers and indices always hold on to what they belong to; a fraction or root may start a line after a space.
    out.push({ key: `${k}`, el, breakable: open && n.kind !== 'sup' && n.kind !== 'sub' });
    open = false;
    number = false;
  });
  return out;
}

/** groups wraps each run of pieces no line may break inside into one unbreakable row. */
function groups(list: readonly Atom[]): ReactNode[] {
  const runs: Atom[][] = [];
  for (const a of list) {
    if (a.breakable || runs.length === 0) runs.push([a]);
    else runs[runs.length - 1].push(a);
  }
  return runs.map((run) =>
    run.length === 1 ? (
      run[0].el
    ) : (
      <View key={run[0].key} style={styles.row}>
        {run.map((a) => a.el)}
      </View>
    ),
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
  frac: { alignItems: 'center', marginHorizontal: SPACE.xxs, paddingVertical: SPACE.xxs },
  bar: { height: 1, alignSelf: 'stretch', marginVertical: 1 },
  radicand: { borderTopWidth: 1, marginTop: SPACE.xxs, paddingLeft: 1 },
  vec: { alignItems: 'center' },
});
