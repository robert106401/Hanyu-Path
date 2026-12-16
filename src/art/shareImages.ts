import { Asset } from 'expo-asset';

const backgrounds = {
  route: require('../../assets/art/share/route.webp'),
  proof: require('../../assets/art/share/proof.webp'),
};

export function shareImageUri(style: keyof typeof backgrounds) {
  return Asset.fromModule(backgrounds[style]).uri;
}
