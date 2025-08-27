export type LocalStorageKey = "user_preference.theme" | "user_preference.auto-fetch-at-load";

export const setKeyInStorage = (key: LocalStorageKey, value: unknown) => {
  localStorage.setItem(key, JSON.stringify(value));
}

export const getKeyFromStorage = (key: LocalStorageKey): string | null => {
  return localStorage.getItem(key);
}

export const removeKeyFromStorage = (key: LocalStorageKey) => {
  localStorage.removeItem(key);
}
