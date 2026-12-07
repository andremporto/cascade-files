import { useEffect, useState } from "react";
import { api } from "../api/tauri";

const COMPOUND_EXTS = [
  ".tar.gz",
  ".tar.xz",
  ".tar.bz2",
  ".tar.zst",
  ".tar.lz",
  ".tar.lzma",
];

export function iconKeyForFile(name: string): string {
  const lower = name.toLowerCase();
  for (const suffix of COMPOUND_EXTS) {
    if (lower.endsWith(suffix)) {
      return `file${suffix}`;
    }
  }
  const dot = lower.lastIndexOf(".");
  if (dot > 0 && dot < lower.length - 1) {
    return `file${lower.slice(dot)}`;
  }
  return name.slice(0, 64);
}

const resolved = new Map<string, string | null>();
const pending = new Set<string>();
const inFlight = new Set<string>();
const listeners = new Map<string, Set<() => void>>();
let flushScheduled = false;

function notify(key: string) {
  const subs = listeners.get(key);
  if (!subs) return;
  for (const fn of subs) {
    fn();
  }
}

function scheduleFlush() {
  if (flushScheduled) return;
  flushScheduled = true;
  queueMicrotask(() => {
    flushScheduled = false;
    if (pending.size === 0) return;
    const batch = Array.from(pending);
    pending.clear();
    for (const k of batch) {
      inFlight.add(k);
    }
    api
      .resolveMimeIcons(batch)
      .then((res) => {
        for (const k of batch) {
          inFlight.delete(k);
          resolved.set(k, res[k] ?? null);
          notify(k);
        }
      })
      .catch(() => {
        for (const k of batch) {
          inFlight.delete(k);
          resolved.set(k, null);
          notify(k);
        }
      });
  });
}

export function useThemeFileIcon(fileName: string, enabled: boolean): string | null {
  const key = enabled ? iconKeyForFile(fileName) : "";
  const [, bump] = useState(0);

  useEffect(() => {
    if (!enabled || !key || resolved.has(key)) return;
    let set = listeners.get(key);
    if (!set) {
      set = new Set();
      listeners.set(key, set);
    }
    const onResolve = () => bump((n) => n + 1);
    set.add(onResolve);
    if (!inFlight.has(key)) {
      pending.add(key);
      scheduleFlush();
    }
    return () => {
      const s = listeners.get(key);
      if (s) {
        s.delete(onResolve);
        if (s.size === 0) listeners.delete(key);
      }
    };
  }, [key, enabled]);

  return enabled && key ? (resolved.get(key) ?? null) : null;
}
