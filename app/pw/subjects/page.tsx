import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getBatchById, getBatchDetail } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function SubjectsPage({
  searchParams,
}: {
  searchParams: { batch_id?: string; name?: string };
}) {
  const id = searchParams.batch_id;
  const batch = id ? await getBatchById(id) : undefined;
  if (!batch) notFound();

  const detail = getBatchDetail(batch);

  return (
    <div className="container-page py-8">
      <nav className="mb-4 flex items-center gap-2 text-sm text-slate-500">
        <Link href="/pw" className="hover:text-brand-600">
          All Batches
        </Link>
        <span>/</span>
        <Link
          href={`/pw/enroll?id=${encodeURIComponent(batch.name)}&batchid=${batch.id}`}
          className="hover:text-brand-600"
        >
          {batch.name}
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-700">Subjects</span>
      </nav>

      {/* Search rail (mirrors the source layout) */}
      <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {["Search for Lectures", "Search for DPPs", "Search for Notes", "Search for Lectures"].map(
          (s, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-500 shadow-sm"
            >
              <span>🔍</span>
              <span className="truncate">{s}</span>
            </div>
          )
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-slate-900">
          {batch.name} — Subjects
        </h1>
        <Link
          href={`/pw/enroll?id=${encodeURIComponent(batch.name)}&batchid=${batch.id}`}
          className="btn-primary"
        >
          Enroll Now
        </Link>
      </div>
      <p className="mt-1 text-sm text-slate-500">
        {detail.subjects.length} subjects · {detail.subjects.reduce((a, s) => a + s.lectures, 0)} lectures ·{" "}
        {detail.subjects.reduce((a, s) => a + s.chapters, 0)} chapters
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {detail.subjects.map((s, i) => (
          <div
            key={i}
            className="card flex items-center gap-4 p-4 hover:-translate-y-0.5 hover:shadow-cardHover"
          >
            <Image
              src={s.icon}
              alt={s.name}
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 rounded-xl object-cover"
              unoptimized
            />
            <div>
              <h3 className="text-base font-bold text-slate-900">{s.name}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {s.lectures} Lectures · {s.chapters} Chapters
              </p>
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
