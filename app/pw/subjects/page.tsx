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

function SubjectsInner() {
  const params = useSearchParams();
  const id = params.get("batch_id");
  const name = params.get("name") || "";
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
    return <div className="container-page py-20 text-center text-slate-500">Loading…</div>;
  }
  if (status === "missing" || !batch) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold">Batch not found</h1>
        <Link href="/pw" className="btn-primary mt-6">Back to All Batches</Link>
      </div>
    );
  }

  const detail = getBatchDetail(batch);
  const totalLectures = detail.subjects.reduce((a, s) => a + s.lectures, 0);
  const totalChapters = detail.subjects.reduce((a, s) => a + s.chapters, 0);

  return (
    <div className="container-page py-8">
      <nav className="mb-4 flex items-center gap-2 text-sm text-slate-500">
        <Link href="/pw" className="hover:text-brand-600">All Batches</Link>
        <span>/</span>
        <Link href={`/pw/enroll?id=${encodeURIComponent(batch.name)}&batchid=${batch.id}`} className="hover:text-brand-600">{batch.name}</Link>
        <span>/</span>
        <span className="font-medium text-slate-700">Subjects</span>
      </nav>

      <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {["Search for Lectures", "Search for DPPs", "Search for Notes", "Search for Lectures"].map((s, i) => (
          <div key={i} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-500 shadow-sm">
            <span>🔍</span><span className="truncate">{s}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-slate-900">{batch.name} — Subjects</h1>
        <Link href={`/pw/enroll?id=${encodeURIComponent(batch.name)}&batchid=${batch.id}`} className="btn-primary">Enroll Now</Link>
      </div>
      <p className="mt-1 text-sm text-slate-500">
        {detail.subjects.length} subjects · {totalLectures} lectures · {totalChapters} chapters
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {detail.subjects.map((s, i) => (
          <div key={i} className="card flex items-center gap-4 p-4 hover:-translate-y-0.5 hover:shadow-cardHover">
            <Image src={s.icon} alt={s.name} width={56} height={56} className="h-14 w-14 shrink-0 rounded-xl object-cover" unoptimized />
            <div>
              <h3 className="text-base font-bold text-slate-900">{s.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{s.lectures} Lectures · {s.chapters} Chapters</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <button className="btn-ghost">Download Lectures Planner</button>
      </div>
    </div>
  );
}

export default function SubjectsPage() {
  return (
    <Suspense fallback={<div className="container-page py-20 text-center text-slate-500">Loading…</div>}>
      <SubjectsInner />
    </Suspense>
  );
}
