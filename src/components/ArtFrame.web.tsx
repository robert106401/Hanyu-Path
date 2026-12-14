import type { ReactNode } from 'react';
import type { ArtKind } from './artStyle';

/** ArtFrame tags a drawing so the refined look's stylesheet can restyle it on the web. */
export function ArtFrame(props: { kind: ArtKind; children: ReactNode }) {
  return (
    <div data-art={props.kind} style={{ display: 'contents' }}>
      {props.children}
    </div>
  );
}
