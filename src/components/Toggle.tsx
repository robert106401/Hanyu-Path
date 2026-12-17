import { Switch } from 'react-native';
import { UI } from '../theme';

/** WEB_THUMB keeps the web switch's knob the same colour when on; react-native-web otherwise paints it teal. */
const WEB_THUMB = { activeThumbColor: UI.surface };

/**
 * Toggle is the app's one on/off switch, so every switch shares the theme's colours: the primary
 * colour when on, and a muted track when off that keeps 3:1 contrast on cards in every theme
 * (docs/design-system.md). Use it instead of React Native's Switch.
 */
export function Toggle(props: { value: boolean; onChange: (on: boolean) => void; label: string }) {
  return (
    <Switch
      value={props.value}
      onValueChange={props.onChange}
      trackColor={{ true: UI.primary, false: UI.muted }}
      thumbColor={UI.surface}
      {...WEB_THUMB}
      accessibilityLabel={props.label}
    />
  );
}
