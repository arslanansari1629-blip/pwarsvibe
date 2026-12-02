"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/data";

const LINK_HREF: Record<string, string> = {
  Study: "/pw",
  Batches: "/pw",
  "All Classes": "/pw",
  "All Tests": "/pw",
  Khazana: "/pw",
  Community: "/pw",
  "Pi Pro": "/pw",
};

export default function Navbar() {
  const pathname = usePathname();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center gap-4">
        <Link href="/pw" className="flex shrink-0 items-center gap-2">
          <Image
            src={SITE.logo}
            alt={SITE.name}
            width={34}
            height={34}
            className="h-8 w-8 rounded-md"
            unoptimized
          />
          <span className="hidden text-lg font-extrabold tracking-tight text-slate-900 sm:block">
            NEXUS<span className="text-brand-600"> LEARNING</span>
          </span>
        </Link>

        <nav className="hidden flex-1 items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link}
              href={LINK_HREF[link]}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              {link}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button className="hidden rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 sm:block">
            Log in
          </button>
          <button
            onClick={() => setProfileOpen(true)}
            className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
            View profile
          </button>
        </div>
      </div>

      {/* Profile slide-over */}
      {profileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onClick={() => setProfileOpen(false)}
          />
          <aside className="relative flex h-full w-80 max-w-[85vw] flex-col bg-white p-6 shadow-xl animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Your Profile</h2>
              <button
                onClick={() => setProfileOpen(false)}
                className="rounded-md p-1 text-slate-500 hover:bg-slate-100"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="mt-6 flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-2xl font-bold text-brand-700">
                NL
              </div>
              <p className="mt-3 text-base font-semibold">NEXUS Student</p>
              <p className="text-sm text-slate-500">student@nexuslearning.ai</p>
            </div>
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span className="text-slate-500">Enrolled batches</span>
                <span className="font-semibold">3</span>
              </div>
              <div className="flex justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span className="text-slate-500">Live classes today</span>
                <span className="font-semibold">2</span>
              </div>
              <div className="flex justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span className="text-slate-500">Doubt sessions</span>
                <span className="font-semibold">1</span>
              </div>
            </div>
            <button className="btn-ghost mt-auto w-full">Switch account</button>
          </aside>
        </div>
      )}
    </header>
  );
}
