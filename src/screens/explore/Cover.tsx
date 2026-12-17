import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { exploreImages } from '../../art/exploreImages';
import { RADIUS } from '../../theme';

export function Cover({ kind }: { kind: keyof typeof exploreImages }) {
  const [failed, setFailed] = useState(false);
  const source = exploreImages[kind];
  if (!source || failed) return null;
  return (
    <View style={kind === 'advisor' ? styles.small : styles.thumb}>
      <Image source={source} onError={() => setFailed(true)} style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: '100%', borderRadius: RADIUS.lg },
  thumb: { width: 72, height: 72, borderRadius: RADIUS.lg },
  small: { width: 96, height: 96, borderRadius: RADIUS.lg },
});
