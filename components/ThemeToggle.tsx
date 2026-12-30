// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Godha Foundation contributors.

'use client';

import { useEffect, useSyncExternalStore } from 'react';

type StadiumTheme = 'dark' | 'light';

const STORAGE_KEY = 'godha-website-theme';
const THEME_CHANGE_EVENT = 'godha-theme-change';

let fallbackTheme: StadiumTheme | null = null;

function getClientTheme(): StadiumTheme {
  if (fallbackTheme !== null) {
    return fallbackTheme;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore restricted storage contexts
  }
  return 'dark';
}

function getServerTheme(): StadiumTheme {
  return 'dark';
}

function subscribeTheme(onStoreChange: () => void): () => void {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getClientTheme, getServerTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function toggleTheme() {
    const next: StadiumTheme = theme === 'dark' ? 'light' : 'dark';
    fallbackTheme = next;
    document.documentElement.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore restricted storage contexts
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="btn btn-subtle"
      aria-pressed={theme === 'light'}
      aria-label="Toggle Dark and Light Stadium Theme"
    >
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}
