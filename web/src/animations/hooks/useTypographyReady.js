import { useSyncExternalStore } from 'react';

let ready = false;
let loading;
const listeners = new Set();
const snapshot = () => ready;

function subscribe(listener) {
  listeners.add(listener);
  loading ??= Promise.allSettled([
    document.fonts.load('600 1em "Geist Variable"'),
    document.fonts.load('400 1em "Geist Variable"'),
    document.fonts.load('400 1em "Geist Mono Variable"'),
  ]).then(() => document.fonts.ready).finally(() => {
    ready = true;
    listeners.forEach(notify => notify());
  });
  return () => listeners.delete(listener);
}

export const useTypographyReady = () => useSyncExternalStore(subscribe, snapshot, () => false);
