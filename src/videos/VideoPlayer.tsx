import { Image, Linking, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../components/Text';
import { SHARE_URL } from '../share.shared';

/**
 * VideoPlayer on native shows the poster and opens the video in the system player, until the
 * app adds a native video module; the web build plays it inline.
 */
export function VideoPlayer(props: { source: string; poster: string; label: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={props.label}
      onPress={() => void Linking.openURL(`${SHARE_URL}/${props.source}`)}
      style={styles.wrap}
    >
      <Image source={{ uri: `${SHARE_URL}/${props.poster}` }} style={styles.fill} resizeMode="contain" />
      <View style={styles.play}>
        <Text style={styles.playText}>▶</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  play: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center' },
  playText: { color: '#fff', fontSize: 26 },
});
