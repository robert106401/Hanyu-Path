/** Listener receives recognition progress: live guesses, then one final result or a failure. */
export type Listener = {
  onPartial: (text: string) => void;
  onFinal: (text: string) => void;
  onError: () => void;
  /** onHearing says whether a voice is coming through right now, so the screen can show that it is listening to it. */
  onHearing?: (hearing: boolean) => void;
};

/** Recognizer turns the learner's speech into text; stop ends listening early. */
export type Recognizer = { start: (listener: Listener) => void; stop: () => void };
