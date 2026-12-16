import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { exploreImages } from '../../art/exploreImages';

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
  image: { width: '100%', height: '100%', borderRadius: 14 },
  thumb: { width: 72, height: 72, borderRadius: 14 },
  small: { width: 96, height: 96, borderRadius: 14 },
});
