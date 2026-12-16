import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { Linking } from 'react-native';
import { APP_VERSION } from '../appVersion';
import { arrivalSource, browserOptsOut, ENDPOINT, onLeave, PLATFORM, reachable } from './device';
import { EventName, type AnalyticsEvent, type Learner, type Outbound } from './events';

/**
 * UsageData records what learners do in the app, anonymously, so Hui can see how the product is
 * used (docs/analytics.md). Events carry a random id for this device, never a name or email, and
 * are sent in small batches to our own Cloudflare endpoint, so guests still never contact Google.
 * The learner can turn it off on Me › Privacy, which also deletes what this device sent.
 */
export interface UsageData {
  /** track records one event; it is dropped when usage data is off. */
  track(event: AnalyticsEvent): void;
  /** noteLearner updates the language, line, level and streak that later events are sent with. */
  noteLearner(learner: Learner): void;
  /** enabled says whether events are recorded; the offline single-file build never records. */
  enabled(): boolean;
  /** setEnabled turns recording on or off; turning it off also deletes this device's events on the server. */
  setEnabled(on: boolean): void;
  subscribe(listener: () => void): () => void;
}

/** Stored is what this device keeps: its random id and whether recording is on. */
type Stored = { id: string; on: boolean };

/** Queued is an event waiting to be sent, with when it happened and the visit it belongs to. */
type Queued = AnalyticsEvent & { at: number; sid: string };

const STORAGE_KEY = 'ml.usage.v1';
/** SESSION_GAP_MS is the quiet time after which the next event starts a new visit, as most analytics tools count it. */
const SESSION_GAP_MS = 30 * 60 * 1000;
/** FLUSH_MS is how long events wait before being sent, so a lesson's events travel together. */
const FLUSH_MS = 15_000;
/** BATCH is the most events sent in one request; the server accepts up to 50. */
const BATCH = 40;
/** QUEUE_CAP bounds what is kept while offline; the oldest events are dropped first. */
const QUEUE_CAP = 300;

/** randomId is 20 random base-36 characters: enough to tell devices apart, and tied to nobody. */
function randomId(): string {
  const bytes = new Uint8Array(20);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') crypto.getRandomValues(bytes);
  else bytes.forEach((_, i) => (bytes[i] = Math.floor(Math.random() * 256)));
  return Array.from(bytes, (b) => (b % 36).toString(36)).join('');
}

function parseStored(raw: string | null): Stored | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== 'object' || value === null) return null;
    const { id, on } = value as Record<string, unknown>;
    return typeof id === 'string' && typeof on === 'boolean' ? { id, on } : null;
  } catch {
    return null;
  }
}

class BatchedUsageData implements UsageData {
  /** stored is null until this device's id has been read from storage; events wait in the queue meanwhile. */
  private stored: Stored | null = null;
  private queue: Queued[] = [];
  private learner: Learner | null = null;
  private session = { id: '', last: 0 };
  private timer: ReturnType<typeof setTimeout> | null = null;
  private listeners = new Set<() => void>();

  constructor(private readonly online: boolean) {
    if (!online) {
      this.stored = { id: '', on: false };
      return;
    }
    void this.load();
    onLeave(() => this.flush());
  }

  private async load(): Promise<void> {
    const saved = parseStored(await AsyncStorage.getItem(STORAGE_KEY).catch(() => null));
    this.stored = saved ?? { id: randomId(), on: !browserOptsOut() };
    if (!saved) {
      this.save();
      // The first visit goes ahead of whatever was queued while the id loaded.
      this.queue.unshift({ name: EventName.FirstOpen, item: arrivalSource(), at: Date.now() - 1, sid: this.sessionId(Date.now()) });
    }
    if (!this.stored.on) this.queue = [];
    this.emit();
    this.schedule();
  }

  private save(): void {
    if (this.stored) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(this.stored)).catch(() => undefined);
  }

  private emit(): void {
    this.listeners.forEach((l) => l());
  }

  /** sessionId is the current visit's id, starting a new visit (and its session_start event) after a quiet gap. */
  private sessionId(now: number): string {
    if (now - this.session.last > SESSION_GAP_MS) {
      this.session.id = randomId();
      this.queue.push({ name: EventName.SessionStart, value: this.learner?.streak ?? 0, at: now, sid: this.session.id });
    }
    this.session.last = now;
    return this.session.id;
  }

  track = (event: AnalyticsEvent): void => {
    if (this.stored && !this.stored.on) return;
    const now = Date.now();
    const sid = this.sessionId(now);
    this.queue.push({ ...event, at: now, sid });
    if (this.queue.length > QUEUE_CAP) this.queue.splice(0, this.queue.length - QUEUE_CAP);
    if (this.queue.length >= BATCH) this.flush();
    else this.schedule();
  };

  noteLearner = (learner: Learner): void => {
    this.learner = learner;
  };

  private schedule(): void {
    if (this.timer || this.queue.length === 0) return;
    this.timer = setTimeout(() => this.flush(), FLUSH_MS);
  }

  /** flush sends what is queued; a failed send puts the events back to try again later. */
  private flush(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    if (!this.stored?.on || !this.learner || this.queue.length === 0) return;
    const events = this.queue.splice(0, BATCH);
    const body = JSON.stringify({ id: this.stored.id, platform: PLATFORM, ver: APP_VERSION, learner: this.learner, sent: Date.now(), events });
    fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' }, body, keepalive: true })
      .then((r) => {
        if (r.status >= 500) this.requeue(events);
      })
      .catch(() => this.requeue(events));
    this.schedule();
  }

  private requeue(events: readonly Queued[]): void {
    this.queue = [...events, ...this.queue].slice(-QUEUE_CAP);
    this.schedule();
  }

  enabled = (): boolean => this.stored?.on ?? false;

  setEnabled = (on: boolean): void => {
    if (!this.online || !this.stored || this.stored.on === on) return;
    this.stored = { ...this.stored, on };
    this.save();
    this.emit();
    if (on) return;
    this.queue = [];
    fetch(ENDPOINT, { method: 'DELETE', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: this.stored.id }) }).catch(() => undefined);
  };

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };
}

/** usageData is the app-wide usage recorder, started once when the app loads. */
export const usageData: UsageData = new BatchedUsageData(reachable());

/** useUsageDataEnabled re-renders when usage data is turned on or off. */
export const useUsageDataEnabled = (): boolean => useSyncExternalStore(usageData.subscribe, usageData.enabled);

/** openOutbound opens a link that leaves the app and counts the click, so partner pages can be measured. */
export function openOutbound(target: Outbound, url: string): void {
  usageData.track({ name: EventName.LinkOpen, item: target });
  void Linking.openURL(url);
}
