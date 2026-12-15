import type { Listener, Recognizer } from './speech.shared';

export type { Listener, Recognizer } from './speech.shared';

/** Minimal shapes of the two browser speech sources; neither ships in TypeScript's DOM types. */
type SpeechResult = { isFinal: boolean; 0: { transcript: string } };
type WebSpeech = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<SpeechResult> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  onspeechstart: (() => void) | null;
  onspeechend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type Dictation = {
  start: (options: { language: string }) => Promise<void>;
  stop: () => Promise<void>;
  onPartial: (cb: (e: { text: string }) => void) => void;
  onFinal: (cb: (e: { text: string }) => void) => void;
  onState: (cb: (e: { state: string; reason?: string }) => void) => void;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => WebSpeech;
  webkitSpeechRecognition?: new () => WebSpeech;
  claude?: { use: (name: string) => Promise<Dictation | null> };
};

/** Browser errors that only mean "nothing was said", as opposed to a blocked or missing microphone. */
const SILENCE_ERRORS = ['no-speech', 'aborted'];

/** once guards a listener so exactly one of onFinal / onError is delivered per attempt. */
function once(listener: Listener): Listener {
  let settled = false;
  const settle = (deliver: () => void) => {
    if (settled) return;
    settled = true;
    deliver();
  };
  return {
    onPartial: (text) => settled || listener.onPartial(text),
    onHearing: (hearing) => settled || listener.onHearing?.(hearing),
    onFinal: (text) => settle(() => listener.onFinal(text)),
    onError: () => settle(listener.onError),
  };
}

/** fromBrowser wraps the Web Speech API, set to Mandarin. */
function fromBrowser(Ctor: new () => WebSpeech): Recognizer {
  let active: WebSpeech | null = null;
  return {
    start(listener) {
      const guarded = once(listener);
      const rec = new Ctor();
      rec.lang = 'zh-CN';
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.onresult = (e) => {
        const results = Array.from(e.results);
        const text = results.map((r) => r[0].transcript).join('');
        if (results.some((r) => r.isFinal)) guarded.onFinal(text);
        else guarded.onPartial(text);
      };
      rec.onerror = (e) => (SILENCE_ERRORS.includes(e.error) ? guarded.onFinal('') : guarded.onError());
      rec.onend = () => guarded.onFinal('');
      // The recogniser's own speech events, not a second microphone stream: on Android a second stream can starve it.
      rec.onspeechstart = () => guarded.onHearing?.(true);
      rec.onspeechend = () => guarded.onHearing?.(false);
      active = rec;
      try {
        rec.start();
      } catch {
        guarded.onError();
      }
    },
    stop: () => active?.stop(),
  };
}

/**
 * fromHost wraps the hosting page's dictation service, used where the
 * browser's own microphone is blocked. Dictation streams settled phrases
 * until stopped, so the first settled phrase ends the attempt.
 */
function fromHost(d: Dictation): Recognizer {
  let current: Listener | null = null;
  let heard = '';
  const finish = () => {
    current?.onFinal(heard.trim());
    current = null;
  };
  d.onPartial(({ text }) => {
    current?.onHearing?.(true);
    current?.onPartial(heard + text);
  });
  d.onFinal(({ text }) => {
    heard += text;
    d.stop().then(finish, finish);
  });
  d.onState(({ state }) => {
    if (state === 'idle') finish();
  });
  return {
    start(listener) {
      const guarded = once(listener);
      heard = '';
      current = guarded;
      d.start({ language: 'zh' }).catch(guarded.onError);
    },
    stop: () => void d.stop().then(finish, finish),
  };
}

/**
 * getRecognizer returns the speech source for this page, or null where
 * there is none (the speaking exercise then only offers a skip). The host's
 * dictation can become available well after load, so the choice between it
 * and the browser's own recognition is made at each start.
 */
export function getRecognizer(): Recognizer | null {
  const w = window as SpeechWindow;
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  const browser = Ctor ? fromBrowser(Ctor) : null;
  if (!w.claude) return browser;

  let host: Recognizer | null = null;
  w.claude.use('dictation').then(
    (d) => {
      if (d) host = fromHost(d);
    },
    () => undefined,
  );
  let active: Recognizer | null = null;
  return {
    start(listener) {
      active = host ?? browser;
      if (!active) return listener.onError();
      active.start(listener);
    },
    stop: () => active?.stop(),
  };
}
