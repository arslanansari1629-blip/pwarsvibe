import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="text-6xl">📚</div>
      <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        The batch or page you are looking for doesn&apos;t exist or may have been
        moved.
      </p>
      <Link href="/pw" className="btn-primary mt-6">
        Back to All Batches
      </Link>
    </div>
  );
}
