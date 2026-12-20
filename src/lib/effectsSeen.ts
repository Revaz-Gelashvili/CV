/** Remembers that the visitor has seen the effects-quality setting. */
const SEEN_KEY = "cv-effects-seen";

/** Whether the visitor has already seen the setting. */
export function readSeen() {
  try {
    return localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return true;
  }
}

export function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* ignore */
  }
}
