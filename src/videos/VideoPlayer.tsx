import { useVideoPlayer, VideoView } from 'expo-video';
import { StyleSheet } from 'react-native';
import { SHARE_URL } from '../share.shared';

/**
 * VideoPlayer plays a video inline with the phone's own controls, starting at once. The files
 * live on the website, so the phone apps stream them from there; the poster is not needed
 * because playback starts straight away.
 */
export function VideoPlayer(props: { source: string; poster: string; label: string }) {
  const player = useVideoPlayer(`${SHARE_URL}/${props.source.replace(/^\//, '')}`, (p) => p.play());
  return <VideoView player={player} nativeControls contentFit="contain" accessibilityLabel={props.label} style={styles.video} />;
}

const styles = StyleSheet.create({ video: { flex: 1, backgroundColor: '#000' } });
