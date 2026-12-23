'use client';

import { useSyncExternalStore, useEffect } from 'react';

const THEME_KEY = 'orgflow-theme';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('theme-change', callback);

  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('theme-change', callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(THEME_KEY) === 'dark';
}

function getServerSnapshot() {
  return false;
}

export function useTheme() {
  const darkMode = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    if (localStorage.getItem(THEME_KEY) === null) {
      localStorage.setItem(THEME_KEY, 'light');
    }

    document.documentElement.classList.toggle(
      'dark',
      darkMode
    );
  }, [darkMode]);

  const setDarkMode = (value: boolean) => {
    localStorage.setItem(
      THEME_KEY,
      value ? 'dark' : 'light'
    );

    document.documentElement.classList.toggle('dark', value);

    window.dispatchEvent(new Event('theme-change'));
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return {
    darkMode,
    setDarkMode,
    toggleTheme,
  };
}
