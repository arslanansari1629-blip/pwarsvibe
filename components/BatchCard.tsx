import Link from "next/link";
import Image from "next/image";
import type { Batch } from "@/lib/data";

export default function BatchCard({ batch }: { batch: Batch }) {
  return (
    <div className="card group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-cardHover">
      <div className="relative">
        <Image
          src={batch.image}
          alt={batch.name}
          width={400}
          height={220}
          className="h-44 w-full object-cover"
          unoptimized
        />
        {batch.discount && (
          <span className="absolute left-3 top-3 rounded-md bg-brand-600 px-2 py-1 text-xs font-bold text-white shadow">
            👑 {batch.batchType}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <span className="chip bg-brand-50 text-brand-700">{batch.exam}</span>
          <span className="chip">{batch.language}</span>
        </div>

        <h3 className="text-base font-bold leading-snug text-slate-900">
          {batch.name}
        </h3>

        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-500">
          📖 {batch.exam}
        </p>
        <p className="mt-1 text-xs text-slate-500">Ongoing | {batch.startDate}</p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            {batch.free ? (
              <span className="text-lg font-extrabold text-brand-600">Free</span>
            ) : (
              <span className="text-lg font-extrabold text-slate-900">
                ₹{batch.price}
              </span>
            )}
            <span className="text-sm text-slate-400 line-through">₹{batch.price}</span>
          </div>
          <span className="rounded bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700">
            {batch.discount}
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
