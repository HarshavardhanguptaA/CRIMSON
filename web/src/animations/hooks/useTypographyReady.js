import { useSyncExternalStore } from 'react';

let ready = false;
let loading;
const listeners = new Set();
const snapshot = () => ready;

function subscribe(listener) {
  listeners.add(listener);
  loading ??= Promise.allSettled([
    document.fonts.load('600 1em "Clash Display"'),
    document.fonts.load('400 1em "General Sans"'),
    document.fonts.load('400 1em "JetBrains Mono"'),
  ]).then(() => document.fonts.ready).finally(() => {
    ready = true;
    listeners.forEach(notify => notify());
  });
  return () => listeners.delete(listener);
}

export const useTypographyReady = () => useSyncExternalStore(subscribe, snapshot, () => false);
