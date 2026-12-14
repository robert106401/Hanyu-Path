/**
 * VideoPlayer plays a video file with the browser's own controls, starting at once. The web
 * build uses a plain video element, so no player script loads from another site.
 */
export function VideoPlayer(props: { source: string; poster: string; label: string }) {
  return (
    <video
      src={props.source}
      poster={props.poster}
      aria-label={props.label}
      controls
      autoPlay
      playsInline
      style={{ width: '100%', height: '100%', objectFit: 'contain', backgroundColor: '#000' }}
    />
  );
}
