import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { AccountStatus, useAccount, type AccountUser } from '../../account/account';
import { Text } from '../../components/Text';
import { UI, RADIUS } from '../../theme';

/** initialOf is the letter a signed-in learner's avatar shows: their name's first letter, else their email's. */
export const initialOf = (user: AccountUser): string => (user.name ?? user.email ?? '?').slice(0, 1).toUpperCase();

/** GuestMark is the blank head-and-shoulders a guest's avatar shows until they have an account. */
export function GuestMark(props: { size: number }) {
  return (
    <Svg width={props.size} height={props.size} viewBox="0 0 24 24">
      <Path
        d="M12 12.5a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5"
        stroke={UI.muted}
        strokeWidth={1.7}
        fill="none"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * AccountAvatar is the small avatar at the head of the home screen, the learner's way into Me:
 * a signed-in learner sees their initial, a guest a blank head with a green plus that invites
 * them to sign in. It draws nothing when accounts are switched off, since there is no Me then.
 */
export function AccountAvatar(props: { size: number }) {
  const { account } = useAccount();
  if (account.status === AccountStatus.Off) return null;
  const user = account.status === AccountStatus.SignedIn ? account.user : null;
  return (
    <View style={[styles.avatar, { width: props.size, height: props.size, borderRadius: props.size / 2 }, user && styles.avatarUser]}>
      {user ? <Text style={styles.initial}>{initialOf(user)}</Text> : <GuestMark size={Math.round(props.size * 0.6)} />}
      {account.status === AccountStatus.Guest && (
        <View style={styles.plus}>
          <Text style={styles.plusText}>+</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    borderWidth: 2,
    borderColor: UI.line,
    backgroundColor: UI.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarUser: { borderColor: UI.primaryLine, backgroundColor: UI.primarySoft },
  initial: { fontSize: 15, fontWeight: '800', color: UI.primaryInk },
  plus: {
    position: 'absolute',
    right: -4,
    bottom: -3,
    width: 16,
    height: 16,
    borderRadius: RADIUS.sm,
    backgroundColor: UI.primary,
    borderWidth: 2,
    borderColor: UI.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusText: { color: '#fff', fontSize: 11, lineHeight: 12, fontWeight: '900' },
});
