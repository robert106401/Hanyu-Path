import { ClassSize } from '../partners/uperClasses';

export const exploreImages = {
  [ClassSize.Standard]: require('../../assets/art/explore/standard.webp'),
  [ClassSize.Small]: require('../../assets/art/explore/small.webp'),
  [ClassSize.OneToOne]: require('../../assets/art/explore/one.webp'),
  express: require('../../assets/art/explore/express.webp'),
  advisor: require('../../assets/art/explore/advisor.webp'),
} as const;
