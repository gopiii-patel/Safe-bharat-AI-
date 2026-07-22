import { User } from '../types';
import { mockUser } from '../data/mockData';

const USER_KEY = 'safebharat_user';
const THEME_KEY = 'safebharat_theme';
const LANG_KEY = 'safebharat_lang';

export function getStoredUser(): User {
  try {
    const data = localStorage.getItem(USER_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading user:', e);
  }
  return mockUser;
}

export function saveStoredUser(user: User): void {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (e) {
    console.error('Error saving user:', e);
  }
}

export function getStoredTheme(): 'dark' | 'light' {
  try {
    return (localStorage.getItem(THEME_KEY) as 'dark' | 'light') || 'dark';
  } catch (e) {
    return 'dark';
  }
}

export function saveStoredTheme(theme: 'dark' | 'light'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {
    console.error('Error saving theme:', e);
  }
}

export function getStoredLang(): string {
  try {
    return localStorage.getItem(LANG_KEY) || 'English';
  } catch (e) {
    return 'English';
  }
}

export function saveStoredLang(lang: string): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (e) {
    console.error('Error saving lang:', e);
  }
}
