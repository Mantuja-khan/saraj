import { useEffect, useState } from "react";
import { Users } from "lucide-react";

const COUNTER_NAMESPACE = "sarajfoundation.com";
const COUNTER_KEY = "total-visits";
const SESSION_COUNTED_KEY = "saraj_visit_counted";
const SESSION_VALUE_KEY = "saraj_visit_value";
const LOCAL_FALLBACK_KEY = "saraj_local_visit_count";

let inflightPromise: Promise<number> | null = null;

function readLocalFallback(increment: boolean): number {
  try {
    const raw = localStorage.getItem(LOCAL_FALLBACK_KEY);
    const current = raw ? Number.parseInt(raw, 10) : 0;
    const base = Number.isFinite(current) && current > 0 ? current : 0;
    const next = increment ? base + 1 : Math.max(base, 1);
    localStorage.setItem(LOCAL_FALLBACK_KEY, String(next));
    return next;
  } catch {
    return 1;
  }
}

async function fetchGlobalVisitorCount(): Promise<number> {
  const alreadyCounted = (() => {
    try {
      return sessionStorage.getItem(SESSION_COUNTED_KEY) === "1";
    } catch {
      return false;
    }
  })();

  if (alreadyCounted) {
    try {
      const cached = sessionStorage.getItem(SESSION_VALUE_KEY);
      if (cached) {
        const parsed = Number.parseInt(cached, 10);
        if (Number.isFinite(parsed) && parsed > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
  }

  if (import.meta.env.MODE === "test" || typeof fetch !== "function") {
    const fallback = readLocalFallback(!alreadyCounted);
    try {
      sessionStorage.setItem(SESSION_COUNTED_KEY, "1");
      sessionStorage.setItem(SESSION_VALUE_KEY, String(fallback));
    } catch {
      // ignore storage errors
    }
    return fallback;
  }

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

    try {
      sessionStorage.setItem(SESSION_COUNTED_KEY, "1");
      sessionStorage.setItem(SESSION_VALUE_KEY, String(value));
      localStorage.setItem(LOCAL_FALLBACK_KEY, String(value));
    } catch {
      // ignore storage errors
    }

    return value;
  } catch {
    const fallback = readLocalFallback(!alreadyCounted);
    try {
      sessionStorage.setItem(SESSION_COUNTED_KEY, "1");
      sessionStorage.setItem(SESSION_VALUE_KEY, String(fallback));
    } catch {
      // ignore storage errors
    }
    return fallback;
  }
}

function getVisitorCountOnce(): Promise<number> {
  if (!inflightPromise) {
    inflightPromise = fetchGlobalVisitorCount().finally(() => {
      inflightPromise = null;
    });
  }
  return inflightPromise;
}

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(() => {
    try {
      const cached = sessionStorage.getItem(SESSION_VALUE_KEY);
      if (cached) {
        const parsed = Number.parseInt(cached, 10);
        if (Number.isFinite(parsed) && parsed > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  useEffect(() => {
    let active = true;
    getVisitorCountOnce().then((value) => {
      if (active) setCount(value);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/80"
      aria-label="Website visitor count"
      data-testid="visitor-counter"
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      <Users className="size-3.5 text-primary" />
      <span className="text-white/65">Total Visitors:</span>
      <span className="font-bold tabular-nums text-white">
        {count !== null ? count.toLocaleString("en-IN") : "..."}
      </span>
    </div>
  );
}
