import { useCallback, useMemo, useSyncExternalStore } from 'react';

export const visibilityKeys = [
  'hideAvailable',
  'hideRequested',
  'hideBlocklisted',
] as const;

export type VisibilityKey = (typeof visibilityKeys)[number];

const storageKey = 'seerr-visibility-filters';
const changeEvent = 'seerr-visibility-filters-change';

// Used when the browser refuses storage access
let fallback = '';

const read = (): string => {
  try {
    return window.localStorage.getItem(storageKey) ?? '';
  } catch {
    return fallback;
  }
};

const write = (value: string) => {
  fallback = value;
  try {
    window.localStorage.setItem(storageKey, value);
  } catch {
    // Keep the in-memory value only
  }
  window.dispatchEvent(new Event(changeEvent));
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(changeEvent, onChange);
  window.addEventListener('storage', onChange);

  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener('storage', onChange);
  };
};

// Filters chosen in this browser, shared by every list of titles
const useVisibilityFilters = () => {
  const stored = useSyncExternalStore(subscribe, read, () => '');
  const active = useMemo(() => stored.split(',').filter(Boolean), [stored]);

  const filters: Record<VisibilityKey, boolean> = {
    hideAvailable: active.includes('hideAvailable'),
    hideRequested: active.includes('hideRequested'),
    hideBlocklisted: active.includes('hideBlocklisted'),
  };

  const toggle = useCallback((key: VisibilityKey) => {
    const current = read().split(',').filter(Boolean);
    write(
      (current.includes(key)
        ? current.filter((k) => k !== key)
        : [...current, key]
      ).join(',')
    );
  }, []);

  const clear = useCallback(() => write(''), []);

  return {
    filters,
    count: visibilityKeys.filter((key) => filters[key]).length,
    toggle,
    clear,
  };
};

export default useVisibilityFilters;
