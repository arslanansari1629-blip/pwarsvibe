import Link from "next/link";
import Image from "next/image";
import type { Batch } from "@/lib/data";

export default function BatchCard({ batch }: { batch: Batch }) {
  const examLabel = batch.exam || "Academic & Competitive";
  const remember = () => {
    try {
      sessionStorage.setItem("pw_batch_" + batch.id, JSON.stringify(batch));
    } catch {
      /* ignore */
    }
  };
  return (
    <div
      onClick={remember}
      className="card group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-cardHover"
    >
      <div className="relative">
        <Image
          src={batch.photo}
          alt={batch.name}
          width={400}
          height={220}
          className="h-44 w-full object-cover"
          unoptimized
        />
        <span className="absolute left-3 top-3 rounded-md bg-brand-600 px-2 py-1 text-xs font-bold text-white shadow">
          👑 Multiple plans inside
        </span>
        {batch.isOffline && (
          <span className="absolute right-3 top-3 rounded-md bg-slate-900/80 px-2 py-1 text-xs font-semibold text-white">
            Offline
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <span className="chip bg-brand-50 text-brand-700">{examLabel}</span>
          <span className="chip">{batch.language}</span>
        </div>

        <h3 className="text-base font-bold leading-snug text-slate-900">
          {batch.name}
        </h3>
        {batch.byName && (
          <p className="mt-1 line-clamp-1 text-xs text-slate-500">{batch.byName}</p>
        )}

        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-500">
          📖 {examLabel}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Ongoing | Started on {batch.start_date}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-brand-600">Free</span>
            <span className="text-sm text-slate-400 line-through">₹{batch.amount}</span>
          </div>
          <span className="rounded bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700">
            100% OFF
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link
            href={`/pw/enroll?id=${encodeURIComponent(batch.name)}&batchid=${batch.id}`}
            className="btn-primary text-center text-xs"
          >
            Enroll Now
          </Link>
          <Link
            href={`/pw/subjects?batch_id=${batch.id}&name=${encodeURIComponent(batch.name)}`}
            className="btn-ghost text-center text-xs"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
