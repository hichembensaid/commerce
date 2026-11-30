document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const root = document.documentElement;
  let storage;
  try {
    storage = window.localStorage;
  } catch (error) {
    if (error.name !== 'SecurityError') throw error;
    console.warn('Theme preferences cannot be saved: browser storage is blocked.', error);
  }

  function savePreference(key, value) {
    if (!storage) return;
    try {
      storage.setItem(key, value);
    } catch (error) {
      if (error.name !== 'SecurityError' && error.name !== 'QuotaExceededError') throw error;
      console.warn('Theme preference could not be saved.', error);
    }
  }

  function readPreference(key) {
    if (!storage) return null;
    try {
      return storage.getItem(key);
    } catch (error) {
      if (error.name !== 'SecurityError') throw error;
      console.warn('Theme preference could not be read.', error);
      return null;
    }
  }

  /* =========================
     DARK MODE
  ========================== */
  const darkSwitch = document.getElementById('darkSwitch');
  const darkSwitchMobile = document.getElementById('darkSwitchMobile');
  const savedTheme = readPreference('theme');

  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('theme-color', savedTheme);
    if (darkSwitch) darkSwitch.checked = savedTheme === 'dark';
    if (darkSwitchMobile) darkSwitchMobile.checked = savedTheme === 'dark';
  }

  darkSwitch?.addEventListener('change', e => {
    const theme = e.target.checked ? 'dark' : 'light';
    root.setAttribute('theme-color', theme);
    savePreference('theme', theme);
    if (darkSwitchMobile) darkSwitchMobile.checked = theme === 'dark';
  });

  darkSwitchMobile?.addEventListener('change', e => {
    const theme = e.target.checked ? 'dark' : 'light';
    root.setAttribute('theme-color', theme);
    savePreference('theme', theme);
    if (darkSwitch) darkSwitch.checked = theme === 'dark';
  });

  /* =========================
     RTL / LTR MODE
  ========================== */
  const rtlSwitch = document.getElementById('rtlSwitch');
  const savedDir = readPreference('dir');

  if (savedDir === 'rtl' || savedDir === 'ltr') {
    root.setAttribute('dir', savedDir);
    if (rtlSwitch) rtlSwitch.checked = savedDir === 'rtl';
  }

  rtlSwitch?.addEventListener('change', e => {
    const dir = e.target.checked ? 'rtl' : 'ltr';
    root.setAttribute('dir', dir);
    savePreference('dir', dir);
  });
});