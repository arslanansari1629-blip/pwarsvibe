import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getBatchById, getBatchDetail } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function DemoVideoPage({
  searchParams,
}: {
  searchParams: { id?: string; batch_name?: string };
}) {
  const id = searchParams.id;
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
        <span className="font-medium text-slate-700">Demo Videos</span>
      </nav>

      <h1 className="text-2xl font-extrabold text-slate-900">
        Demo Videos — {batch.name}
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Watch sample lectures from our top faculty before you enroll.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {detail.demoVideos.map((v, i) => (
          <div key={i} className="card overflow-hidden">
            <div className="relative">
              <Image
                src={v.thumb}
                alt={v.title}
                width={400}
                height={220}
                className="h-44 w-full object-cover"
                unoptimized
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-brand-700 shadow-lg">
                  ▶
                </span>
              </span>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold text-slate-800">{v.title}</h3>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                <span className="rounded bg-slate-100 px-2 py-0.5">{v.type}</span>
                <span>{v.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
