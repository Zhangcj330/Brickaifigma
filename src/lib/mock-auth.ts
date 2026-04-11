export const MOCK_AUTH_STORAGE_KEY = "brickai-authenticated";

export function isMockAuthenticated() {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(MOCK_AUTH_STORAGE_KEY) === "true";
}

export function setMockAuthenticated(value: boolean) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(MOCK_AUTH_STORAGE_KEY, value ? "true" : "false");
}
