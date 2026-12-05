"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/**
 * Selected zone slugs. Lives in a tiny external store mirrored in
 * sessionStorage, so the choice survives filter changes and a page refresh in
 * the same tab. Storage can be blocked or empty: every access is in try/catch
 * and an in-memory copy is the fallback.
 */

const KEY = "aim:zone-selection";
const EVENT = "aim:zone-selection-change";
const EMPTY = "[]";

let memory = EMPTY;

function read(): string {
  try {
    return window.sessionStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

function write(ids: string[]) {
  memory = JSON.stringify(ids);
  try {
    window.sessionStorage.setItem(KEY, memory);
  } catch {
    // Storage blocked (private mode, quota): the in-memory copy is enough.
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function parse(snapshot: string): string[] {
  try {
    const value: unknown = JSON.parse(snapshot);
    if (!Array.isArray(value)) return [];
    return [...new Set(value.filter((v): v is string => typeof v === "string"))];
  } catch {
    return [];
  }
}

/** Always derive from the latest stored value, never from a stale closure. */
const readIds = () => parse(read());

export function useZoneSelection() {
  const snapshot = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ids = useMemo(() => parse(snapshot), [snapshot]);

  const add = useCallback((more: string[]) => {
    write([...new Set([...readIds(), ...more])]);
  }, []);
  const remove = useCallback((gone: string[]) => {
    const drop = new Set(gone);
    write(readIds().filter((id) => !drop.has(id)));
  }, []);
  const clear = useCallback(() => write([]), []);

  return { ids, add, remove, clear };
}
