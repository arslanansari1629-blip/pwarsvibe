"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FILTER_TABS, normalizeBatch, type Batch, type FilterTag } from "@/lib/data";
import BatchCard from "@/components/BatchCard";

const PAGE_SIZE = 500;
const UPSTREAM = "https://nexuslearnings.ai.studio/api/batches";

type Fetched = { batches: Batch[]; total: number; hasMore: boolean; source: string };

// Fetch one page: try the browser→upstream request first (works in the
// preview because the source site calls this API from the browser), then
// fall back to our own server proxy (which itself falls back when offline).
async function fetchOne(pg: number): Promise<Fetched> {
  const qs = `limit=${PAGE_SIZE}&page=${pg}`;
  try {
    const res = await fetch(`${UPSTREAM}?${qs}`, { cache: "no-store" });
    if (res.ok) {
      const j = await res.json();
      const raw = (j.batches || []).map(normalizeBatch);
      return {
        batches: raw,
        total: j.total ?? raw.length,
        hasMore: !!j.hasMore,
        source: "live",
      };
    }
  } catch {
    /* CORS / network — fall through to proxy */
  }
  const res = await fetch(`/api/batches?${qs}`);
  const d = await res.json();
  return {
    batches: d.batches || [],
    total: d.total ?? 0,
    hasMore: !!d.hasMore,
    source: d.source || "fallback",
  };
}

export default function BatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [source, setSource] = useState<"live" | "fallback">("fallback");
  const [active, setActive] = useState<FilterTag>("All");
  const [query, setQuery] = useState("");

  const load = useCallback(async (pg: number, replace: boolean) => {
    const d = await fetchOne(pg);
    setSource(d.source as "live" | "fallback");
    setTotal(d.total);
    setHasMore(d.hasMore);
    setBatches((prev) => (replace ? d.batches : [...prev, ...d.batches]));
    return d;
  }, []);

  useEffect(() => {
    load(1, true).finally(() => setLoading(false));
  }, [load]);

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    const d = await load(page + 1, false);
    if (d.hasMore) setPage((p) => p + 1);
    setLoadingMore(false);
  };

  // Load the entire catalogue in one go (used by "Load all batches").
  const loadAll = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    let pg = page;
    try {
      while (true) {
        const next = pg + 1;
        const d = await fetchOne(next);
        if (!d.batches.length) break;
        setBatches((prev) => [...prev, ...d.batches]);
        pg = next;
        setPage(next);
        setTotal(d.total);
        if (!d.hasMore) {
          setHasMore(false);
          break;
        }
      }
    } finally {
      setLoadingMore(false);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return batches.filter((b) => {
      const tagOk = active === "All" || b.filters.includes(active);
      const queryOk =
        !q ||
        b.name.toLowerCase().includes(q) ||
        (b.exam || "").toLowerCase().includes(q) ||
        b.language.toLowerCase().includes(q) ||
        b.byName.toLowerCase().includes(q);
      return tagOk && queryOk;
    });
  }, [active, query, batches]);

  return (
    <div className="container-page py-8">
      {/* Hero */}
      <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-emerald-800 px-6 py-10 text-white shadow-card sm:px-10 sm:py-14">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-100">
          NEXUS Learning
        </p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">All Batches</h1>
        <p className="mt-3 max-w-2xl text-brand-50/90">
          Live interactive batches for JEE, NEET, GATE, UPSC and school
          excellence — taught by India&apos;s top faculty. Enroll free and start
          learning today.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/pw" className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-brand-700 shadow hover:bg-brand-50">
            Browse Batches
          </Link>
          <Link href="/pw" className="rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
            Explore Khazana
          </Link>
        </div>
      </section>

      {/* Search + count */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-bold text-slate-900">
          {loading
            ? "Loading batches…"
            : `${filtered.length.toLocaleString()} of ${total.toLocaleString()} batches`}
          {!loading && (
            <span className="ml-2 align-middle text-xs font-normal text-slate-400">
              {source === "live" ? "live from API" : "cached"}
            </span>
          )}
        </h2>
        <div className="relative w-full sm:max-w-xs">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            🔍
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for batches…"
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-700 shadow-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </div>
      </div>

      {/* Filter tabs */}
      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={
              "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition " +
              (active === tab
                ? "bg-brand-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50")
            }
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid / states */}
      {loading ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-xl bg-slate-200/70" />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((batch) => (
            <BatchCard key={batch.id} batch={batch} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <div className="text-4xl">🔍</div>
          <h3 className="mt-3 text-lg font-semibold text-slate-800">No Batches Found</h3>
          <p className="mt-1 text-sm text-slate-500">
            Try searching for other terms like &quot;Arjuna&quot;, &quot;Lakshya&quot;,
            &quot;JEE&quot;, or &quot;NEET&quot;.
          </p>
          <button
            onClick={() => {
              setActive("All");
              setQuery("");
            }}
            className="btn-ghost mt-4"
          >
            Reset Search
          </button>
        </div>
      )}

      {hasMore && (
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={loadMore} disabled={loadingMore} className="btn-primary disabled:opacity-60">
              {loadingMore ? "Loading…" : "Load More Batches"}
            </button>
            <button onClick={loadAll} disabled={loadingMore} className="btn-ghost disabled:opacity-60">
              Load all batches
            </button>
          </div>
          <p className="text-xs text-slate-400">
            Showing {batches.length.toLocaleString()} of {total.toLocaleString()}
          </p>
        </div>
      )}
      {!hasMore && batches.length > 0 && (
        <p className="mt-8 text-center text-sm text-slate-400">✨ All batches loaded</p>
      )}
    </div>
  );
}
