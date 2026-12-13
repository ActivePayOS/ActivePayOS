// Stable task IDs keep completion attached to the task when content is reordered.
// v2 intentionally does not reuse the old positional checklist keys.
const memory = new Map<string, string>();
const changeEvent = "activepayos:toolkit-progress";

export function toolkitProgressKey(slug: string) {
  return `activepayos:toolkit:${slug}:checks:v2`;
}

export function readToolkitProgress(key: string): string {
  if (memory.has(key)) return memory.get(key)!;
  try { return localStorage.getItem(key) ?? "{}"; }
  catch { return memory.get(key) ?? "{}"; }
}

export function parseToolkitProgress(raw: string): Record<string, boolean> {
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter(([, checked]) => checked === true));
  } catch { return {}; }
}

export function writeToolkitProgress(key: string, progress: Record<string, boolean>) {
  const raw = JSON.stringify(progress);
  try {
    localStorage.setItem(key, raw);
    memory.delete(key);
  } catch { memory.set(key, raw); }
  window.dispatchEvent(new Event(changeEvent));
}

export function subscribeToolkitProgress(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

export function clearToolkitMemory() {
  memory.clear();
  window.dispatchEvent(new Event(changeEvent));
}
