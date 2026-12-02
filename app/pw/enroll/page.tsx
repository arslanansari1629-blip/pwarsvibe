"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { getBatchDetail, type Batch } from "@/lib/data";

function readStored(id?: string | null): Batch | null {
  if (!id || typeof window === "undefined") return null;
  try {
    const s = sessionStorage.getItem("pw_batch_" + id);
    return s ? (JSON.parse(s) as Batch) : null;
  } catch {
    return null;
  }
}

function EnrollInner() {
  const params = useSearchParams();
  const id = params.get("batchid");
  const name = params.get("id") || "";
  const [batch, setBatch] = useState<Batch | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "missing">("loading");

  useEffect(() => {
    const stored = readStored(id);
    if (stored) {
      setBatch(stored);
      setStatus("ready");
      return;
    }
    fetch("/api/batches?page=1&limit=100")
      .then((r) => r.json())
      .then((d) => {
        const b = (d.batches || []).find((x: Batch) => x.id === id);
        if (b) {
          setBatch(b);
          setStatus("ready");
        } else setStatus("missing");
      })
      .catch(() => setStatus("missing"));
  }, [id]);

  if (status === "loading") {
    return <div className="container-page py-20 text-center text-slate-500">Loading batch…</div>;
  }
  if (status === "missing" || !batch) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold">Batch not found</h1>
        <p className="mt-2 text-slate-500">This batch may no longer be available.</p>
        <Link href="/pw" className="btn-primary mt-6">Back to All Batches</Link>
      </div>
    );
  }

  const detail = getBatchDetail(batch);
  const examLabel = batch.exam || "Academic & Competitive";

  return (
    <div className="container-page py-8">
      <nav className="mb-4 flex items-center gap-2 text-sm text-slate-500">
        <Link href="/pw" className="hover:text-brand-600">All Batches</Link>
        <span>/</span>
        <span className="font-medium text-slate-700">{batch.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
            <Image src={batch.photo} alt={batch.name} width={900} height={360} className="h-56 w-full object-cover sm:h-72" unoptimized />
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip bg-brand-50 text-brand-700">{examLabel}</span>
                <span className="chip">{batch.language}</span>
                <span className="chip">{batch.isOffline ? "Offline Batch" : "Multiple plans inside"}</span>
              </div>
              <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">{batch.name}</h1>
              <p className="mt-2 text-sm text-slate-500">📖 {examLabel} · Ongoing | Started on {batch.start_date}</p>
            </div>
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-xl font-bold text-slate-900">This Batch Includes</h2>
            <ul className="mt-4 space-y-3">
              {detail.includes.map((line, i) => {
                const [label, ...rest] = line.split(":");
                return (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">✓</span>
                    <span><span className="font-semibold text-slate-900">{label}:</span> {rest.join(":")}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Demo Videos</h2>
              <Link href={`/pw/demo_video?id=${batch.id}&batch_name=${encodeURIComponent(batch.name)}`} className="text-sm font-semibold text-brand-600 hover:underline">View All &gt;</Link>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {detail.demoVideos.slice(0, 4).map((v, i) => (
                <div key={i} className="group flex gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-brand-300 hover:bg-brand-50/40">
                  <Image src={v.thumb} alt={v.title} width={120} height={68} className="h-16 w-28 shrink-0 rounded-lg object-cover" unoptimized />
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-sm font-semibold text-slate-800">{v.title}</p>
                    <p className="mt-1 text-xs text-slate-500">{v.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-xl font-bold text-slate-900">Know Your Teachers</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {detail.teachers.map((t, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                  <Image src={t.image} alt={t.name} width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" unoptimized />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">{t.name}</p>
                    <p className="truncate text-xs text-slate-500">{t.subject}</p>
                    {t.exp ? <p className="text-xs text-brand-600">Exp: {t.exp} yrs</p> : null}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-20 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-brand-600">Free</span>
              <span className="text-sm text-slate-400 line-through">₹{batch.amount}</span>
            </div>
            <span className="inline-block rounded bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700">100% OFF</span>
            <button className="btn-primary w-full">Enroll Now</button>
            <Link href={`/pw/subjects?batch_id=${batch.id}&name=${encodeURIComponent(batch.name)}`} className="btn-ghost w-full">View Batch Details</Link>
            <ul className="space-y-2 pt-2 text-sm text-slate-600">
              <li className="flex items-center gap-2">✅ Live interactive classes</li>
              <li className="flex items-center gap-2">✅ Recorded lectures</li>
              <li className="flex items-center gap-2">✅ Doubt solving</li>
              <li className="flex items-center gap-2">✅ DPP & test series</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function EnrollPage() {
  return (
    <Suspense fallback={<div className="container-page py-20 text-center text-slate-500">Loading…</div>}>
      <EnrollInner />
    </Suspense>
  );
}
