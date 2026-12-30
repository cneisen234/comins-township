import { useSyncExternalStore } from "react";
import type { Typed } from "@/lib/checks";

// What someone typed, kept until it's sent: through a refusal, a refresh, or a look at another page. It goes when the
// tab closes. Held here as well, for a browser that keeps nothing.

const NOTHING = "{}";
const held = new Map<string, string>();
const watching = new Set<() => void>();

function read(key: string): string {
  let text = held.get(key);
  if (text === undefined) {
    try {
      text = sessionStorage.getItem(key) ?? NOTHING;
    } catch {
      // on purpose: a browser that keeps nothing kept nothing
      text = NOTHING;
    }
    held.set(key, text);
  }
  return text;
}

const now = (key: string) => JSON.parse(read(key)) as Typed;

function write(key: string, typed: Typed) {
  held.set(key, JSON.stringify(typed));
  try {
    if (Object.keys(typed).length) sessionStorage.setItem(key, JSON.stringify(typed));
    else sessionStorage.removeItem(key);
  } catch {
    // on purpose: a browser that keeps nothing still has it in `held`
  }
  for (const tell of watching) tell();
}

const watch = (tell: () => void) => {
  // Another tab changed it.
  const onStorage = (e: StorageEvent) => {
    if (e.key) held.delete(e.key);
    else held.clear();
    tell();
  };
  watching.add(tell);
  window.addEventListener("storage", onStorage);
  return () => {
    watching.delete(tell);
    window.removeEventListener("storage", onStorage);
  };
};

export function useKept(name: string) {
  const key = `kept:${name}`;
  const text = useSyncExternalStore(
    watch,
    () => read(key),
    () => NOTHING,
  );
  return {
    kept: JSON.parse(text) as Typed,
    keep: (change: Typed) => write(key, { ...now(key), ...change }),
    /** Lets go of what was sent. What was typed since then stays. */
    forget: (sent: Typed) => write(key, Object.fromEntries(Object.entries(now(key)).filter(([n, typed]) => typed !== sent[n]))),
  };
}
