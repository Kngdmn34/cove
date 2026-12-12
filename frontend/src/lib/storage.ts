/**
 * Reads a Cove localStorage key, migrating the matching pre-rename `nofira_`
 * key once so existing guest data survives the rebrand.
 */
const PREFIX = "cove_";
const LEGACY_PREFIX = "nofira_";

export function readStorage(key: string): string | null {
  if (typeof window === "undefined") return null;

  try {
    const value = window.localStorage.getItem(key);
    if (value !== null) return value;
    if (!key.startsWith(PREFIX)) return null;

    const legacyKey = LEGACY_PREFIX + key.slice(PREFIX.length);
    const legacy = window.localStorage.getItem(legacyKey);
    if (legacy === null) return null;

    window.localStorage.setItem(key, legacy);
    window.localStorage.removeItem(legacyKey);
    return legacy;
  } catch {
    return null;
  }
}
