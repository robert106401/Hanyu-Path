import type { ReactNode } from 'react';
import type { ArtKind } from './artStyle';

/** ArtFrame tags a drawing for the refined stylesheet; native builds only have the playful look, so it adds nothing. */
export function ArtFrame(props: { kind: ArtKind; children: ReactNode }) {
  return <>{props.children}</>;
}
