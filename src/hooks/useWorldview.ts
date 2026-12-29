import { useEffect, useState } from 'react';
import type { WorldviewKey } from '../data/analogies';

const STORAGE_KEY = 'bigdata_worldview_v1';
const EVENT_NAME = 'bigdata-worldview-change';

function readStoredWorldview(): WorldviewKey {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'library' || raw === 'btube' || raw === 'minecraft') {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'library';
}

export function useWorldview() {
  const [worldview, setWorldviewState] = useState<WorldviewKey>(() => readStoredWorldview());

  useEffect(() => {
    const handler = () => setWorldviewState(readStoredWorldview());
    window.addEventListener(EVENT_NAME, handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener(EVENT_NAME, handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  const setWorldview = (next: WorldviewKey) => {
    setWorldviewState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event(EVENT_NAME));
  };

  return { worldview, setWorldview };
}
