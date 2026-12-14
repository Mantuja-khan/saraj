import { useEffect, useState } from "react";
import { Users } from "lucide-react";

const COUNTER_NAMESPACE = "sarajfoundation.com";
const COUNTER_KEY = "unique-visitors";
const STORAGE_COUNTED_KEY = "saraj_unique_visitor_counted";
const STORAGE_VALUE_KEY = "saraj_unique_visitor_value";
const COOKIE_NAME = "saraj_unique_visitor_counted";

let inflightPromise: Promise<number> | null = null;
let memoryResolvedCount: number | null = null;

function hasCookieFlag(): boolean {
  try {
    return document.cookie
      .split(";")
      .some((part) => part.trim().startsWith(`${COOKIE_NAME}=1`));
  } catch {
    return false;
  }
}

function setCookieFlag(): void {
  try {
    // Persist for 10 years so reopening Chrome recognizes the same user
    document.cookie = `${COOKIE_NAME}=1; max-age=315360000; path=/; SameSite=Lax`;
  } catch {
    // ignore cookie errors
  }
}

export function hasVisitorBeenCounted(): boolean {
  try {
    if (localStorage.getItem(STORAGE_COUNTED_KEY) === "1") {
      return true;
    }
  } catch {
    // ignore storage errors
  }
  return hasCookieFlag();
}

function markVisitorCounted(value: number): void {
  try {
    localStorage.setItem(STORAGE_COUNTED_KEY, "1");
    localStorage.setItem(STORAGE_VALUE_KEY, String(value));
  } catch {
    // ignore storage errors
  }
  setCookieFlag();
}

function readCachedValue(): number | null {
  try {
    const raw = localStorage.getItem(STORAGE_VALUE_KEY);
    if (!raw) return null;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  } catch {
    return null;
  }
}

function readLocalFallback(increment: boolean): number {
  const existing = readCachedValue() ?? 0;
  const next = increment ? existing + 1 : Math.max(existing, 1);
  markVisitorCounted(next);
  return next;
}

async function fetchUniqueVisitorCount(): Promise<number> {
  if (memoryResolvedCount !== null) {
    return memoryResolvedCount;
  }

  const alreadyCounted = hasVisitorBeenCounted();

  if (import.meta.env.MODE === "test" || typeof fetch !== "function") {
    const value = readLocalFallback(!alreadyCounted);
    memoryResolvedCount = value;
    return value;
  }

  // Only hit (increment) once per unique browser/Chrome; returning visits only read (/get/)
  const endpoint = alreadyCounted
    ? `https://abacus.jasoncameron.dev/get/${COUNTER_NAMESPACE}/${COUNTER_KEY}`
    : `https://abacus.jasoncameron.dev/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;

  try {
    const res = await fetch(endpoint, { method: "GET" });
    if (!res.ok) throw new Error(`Counter HTTP ${res.status}`);
    const data = (await res.json()) as { value?: unknown };
    const value = typeof data.value === "number" ? data.value : Number(data.value);
    if (!Number.isFinite(value) || value < 0) {
      throw new Error("Invalid counter value");
    }

    markVisitorCounted(value);
    memoryResolvedCount = value;
    return value;
  } catch {
    const fallback = readLocalFallback(!alreadyCounted);
    memoryResolvedCount = fallback;
    return fallback;
  }
}

function getUniqueVisitorCountOnce(): Promise<number> {
  if (!inflightPromise) {
    inflightPromise = fetchUniqueVisitorCount().finally(() => {
      inflightPromise = null;
    });
  }
  return inflightPromise;
}

/** Test-only helper to simulate a fresh browser tab/reopen in unit tests */
export function resetVisitorMemoryForTest(): void {
  memoryResolvedCount = null;
  inflightPromise = null;
}

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(() => memoryResolvedCount ?? readCachedValue());

  useEffect(() => {
    let active = true;
    getUniqueVisitorCountOnce().then((value) => {
      if (active) setCount(value);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/80"
      aria-label="Website unique visitor count"
      data-testid="visitor-counter"
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      <Users className="size-3.5 text-primary" />
      <span className="text-white/65">Total Visitors:</span>
      <span className="font-bold tabular-nums text-white" data-testid="visitor-count-value">
        {count !== null ? count.toLocaleString("en-IN") : "..."}
      </span>
    </div>
  );
}
