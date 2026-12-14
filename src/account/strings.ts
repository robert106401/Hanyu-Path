import type { Gloss, Locale } from '../content/types';
import { AuthError } from './account';

const STRINGS = {
  tabMe: { en: 'Me', id: 'Saya' },
  saveTitle: { en: 'Save your progress', id: 'Simpan kemajuanmu' },
  saveHint: {
    en: 'Create a free account to keep your streak and words safe on any device.',
    id: 'Buat akun gratis agar runtunan dan kosakatamu aman di perangkat mana pun.',
  },
  welcomeBack: { en: 'Welcome back!', id: 'Selamat datang kembali!' },
  welcomeBackHint: { en: 'Sign in to pick up where you left off.', id: 'Masuk untuk melanjutkan belajarmu.' },
  resetTitle: { en: 'Reset password', id: 'Atur ulang kata sandi' },
  resetHint: {
    en: "Enter your email and we'll send you a link to set a new password.",
    id: 'Masukkan emailmu dan kami akan mengirim tautan untuk membuat kata sandi baru.',
  },
  google: { en: 'Continue with Google', id: 'Lanjutkan dengan Google' },
  or: { en: 'or', id: 'atau' },
  email: { en: 'Email', id: 'Email' },
  password: { en: 'Password (6+ characters)', id: 'Kata sandi (min. 6 karakter)' },
  passwordPlain: { en: 'Password', id: 'Kata sandi' },
  createAccount: { en: 'Create account', id: 'Buat akun' },
  signIn: { en: 'Sign in', id: 'Masuk' },
  sendLink: { en: 'Send reset link', id: 'Kirim tautan' },
  haveAccount: { en: 'I already have an account', id: 'Saya sudah punya akun' },
  needAccount: { en: 'New here? Create an account', id: 'Baru di sini? Buat akun' },
  forgot: { en: 'Forgot password?', id: 'Lupa kata sandi?' },
  backToSignIn: { en: 'Back to sign in', id: 'Kembali ke halaman masuk' },
  linkSent: {
    en: 'Check your inbox for the reset link.',
    id: 'Cek kotak masukmu untuk tautan atur ulang.',
  },
  learner: { en: 'Learner', id: 'Pelajar' },
  synced: { en: 'Saved to the cloud', id: 'Tersimpan di cloud' },
  syncing: { en: 'Syncing…', id: 'Menyinkronkan…' },
  offline: { en: 'Offline · will sync later', id: 'Offline · disinkronkan nanti' },
  streakDays: { en: 'Day streak', id: 'Hari beruntun' },
  totalXp: { en: 'Total XP', id: 'Total XP' },
  wordsLearned: { en: 'Words', id: 'Kata' },
  lessonsDone: { en: 'Lessons', id: 'Pelajaran' },
  signOut: { en: 'Sign out', id: 'Keluar' },
  deleteAccount: { en: 'Delete account', id: 'Hapus akun' },
  deleteWarning: {
    en: 'This permanently deletes your account and the progress saved in it.',
    id: 'Ini akan menghapus akunmu beserta kemajuan yang tersimpan secara permanen.',
  },
  deleteConfirm: { en: 'Delete forever', id: 'Hapus permanen' },
  cancel: { en: 'Cancel', id: 'Batal' },
  loading: { en: 'Checking your account…', id: 'Memeriksa akunmu…' },
  guest: { en: 'Guest', id: 'Tamu' },
  guestNote: { en: 'Progress is saved on this device only', id: 'Kemajuan hanya tersimpan di perangkat ini' },
  accountTitle: { en: 'Account', id: 'Akun' },
  signedInAs: { en: 'Signed in as', id: 'Masuk sebagai' },
  close: { en: 'Close', id: 'Tutup' },
  haveAccountAsk: { en: 'Already have an account?', id: 'Sudah punya akun?' },
  frontTitle: { en: 'Save your path', id: 'Simpan jalurmu' },
  frontHint: {
    en: 'A free account keeps your progress safe. Or start as a guest and sign up later.',
    id: 'Akun gratis menjaga kemajuanmu tetap aman. Atau mulai sebagai tamu dan daftar nanti.',
  },
  perkDevices: { en: 'Same progress on phone and web', id: 'Kemajuan sama di HP dan web' },
  perkSafe: { en: 'Streak and words backed up', id: 'Runtunan dan kosakata tersimpan' },
  perkFree: { en: 'Free, one step', id: 'Gratis, satu langkah' },
  emailHint: {
    en: "New here? We'll create your account. Been here before? We'll sign you in.",
    id: 'Baru? Kami buatkan akunmu. Sudah pernah? Kami langsung masukkan.',
  },
  continue: { en: 'Continue', id: 'Lanjut' },
  authCta: { en: 'Sign in or sign up', id: 'Masuk atau daftar' },
  emailCta: { en: 'Continue with email', id: 'Lanjutkan dengan email' },
  guestCta: { en: 'Continue as guest', id: 'Lanjut sebagai tamu' },
  guestHint: {
    en: 'Every lesson works without an account. Sign up any time from Me.',
    id: 'Semua pelajaran bisa dipakai tanpa akun. Daftar kapan saja di Saya.',
  },
} as const satisfies Record<string, Gloss>;

const ERROR_TEXT: Record<AuthError, Gloss> = {
  invalidEmail: { en: 'Please enter a valid email address.', id: 'Masukkan alamat email yang valid.' },
  wrongPassword: {
    en: 'That password does not match this email. Signed up with Google? Use the Google button.',
    id: 'Kata sandi tidak cocok dengan email ini. Daftar dengan Google? Pakai tombol Google.',
  },
  weakPassword: { en: 'Use at least 6 characters for your password.', id: 'Kata sandi minimal 6 karakter.' },
  emailInUse: {
    en: 'This email already has an account. Try signing in.',
    id: 'Email ini sudah punya akun. Coba masuk.',
  },
  tooManyTries: { en: 'Too many tries. Please wait a moment.', id: 'Terlalu banyak percobaan. Tunggu sebentar.' },
  network: { en: 'No connection. Check your internet and try again.', id: 'Tidak ada koneksi. Periksa internetmu lalu coba lagi.' },
  cancelled: { en: 'Sign-in was cancelled.', id: 'Proses masuk dibatalkan.' },
  signInAgain: {
    en: 'For your safety, sign out and sign in again, then retry.',
    id: 'Demi keamanan, keluar lalu masuk lagi, kemudian coba ulang.',
  },
  unknown: { en: 'Something went wrong. Please try again.', id: 'Terjadi kesalahan. Silakan coba lagi.' },
};

/** AccountStringKey names every string on the account screens. */
export type AccountStringKey = keyof typeof STRINGS;

/** at returns an account-screen string in the chosen locale; kept apart from i18n.ts so course work does not collide. */
export const at = (locale: Locale, key: AccountStringKey): string => STRINGS[key][locale];

/** errorText explains a failed account action in the chosen locale. */
export const errorText = (locale: Locale, error: AuthError): string => ERROR_TEXT[error][locale];
