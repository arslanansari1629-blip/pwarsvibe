import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getBatchById, getBatchDetail } from "@/lib/data";

export default function EnrollPage({
  searchParams,
}: {
  searchParams: { id?: string; batchid?: string };
}) {
  const id = searchParams.batchid;
  const batch = id ? getBatchById(id) : undefined;
  if (!batch) notFound();

  const detail = getBatchDetail(batch);

  return (
    <div className="container-page py-8">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-2 text-sm text-slate-500">
        <Link href="/pw" className="hover:text-brand-600">
          All Batches
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-700">{batch.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main */}
        <div className="space-y-8 lg:col-span-2">
          {/* Banner */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
            <Image
              src={batch.image}
              alt={batch.name}
              width={900}
              height={360}
              className="h-56 w-full object-cover sm:h-72"
              unoptimized
            />
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip bg-brand-50 text-brand-700">{batch.exam}</span>
                <span className="chip">{batch.language}</span>
                <span className="chip">{batch.batchType}</span>
              </div>
              <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {batch.name}
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                📖 {batch.exam} · Ongoing | {batch.startDate}
              </p>
            </div>
          </div>

          {/* This Batch Includes */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-xl font-bold text-slate-900">This Batch Includes</h2>
            <ul className="mt-4 space-y-3">
              {detail.includes.map((line, i) => {
                const [label, ...rest] = line.split(":");
                return (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                      ✓
                    </span>
                    <span>
                      <span className="font-semibold text-slate-900">{label}:</span>{" "}
                      {rest.join(":")}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Demo Videos */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Demo Videos</h2>
              <Link
                href={`/pw/demo_video?id=${batch.id}&batch_name=${encodeURIComponent(batch.name)}`}
                className="text-sm font-semibold text-brand-600 hover:underline"
              >
                View All &gt;
              </Link>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {detail.demoVideos.slice(0, 4).map((v, i) => (
                <div
                  key={i}
                  className="group flex gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-brand-300 hover:bg-brand-50/40"
                >
                  <Image
                    src={v.thumb}
                    alt={v.title}
                    width={120}
                    height={68}
                    className="h-16 w-28 shrink-0 rounded-lg object-cover"
                    unoptimized
                  />
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-sm font-semibold text-slate-800">
                      {v.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{v.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Know Your Teachers */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <h2 className="text-xl font-bold text-slate-900">Know Your Teachers</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {detail.teachers.map((t, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"
                >
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0 rounded-full object-cover"
                    unoptimized
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {t.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">{t.subject}</p>
                    {t.exp ? (
                      <p className="text-xs text-brand-600">Exp: {t.exp} yrs</p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky enroll card */}
        <aside className="lg:col-span-1">
          <div className="sticky top-20 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex items-baseline gap-2">
              {batch.free ? (
                <span className="text-3xl font-extrabold text-brand-600">Free</span>
              ) : (
                <span className="text-3xl font-extrabold text-slate-900">
                  ₹{batch.price}
                </span>
              )}
              <span className="text-sm text-slate-400 line-through">₹{batch.price}</span>
            </div>
            <span className="inline-block rounded bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700">
              {batch.discount}
            </span>

            <button className="btn-primary w-full">Enroll Now</button>
            <Link
              href={`/pw/subjects?batch_id=${batch.id}&name=${encodeURIComponent(batch.name)}`}
              className="btn-ghost w-full"
            >
              View Batch Details
            </Link>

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
