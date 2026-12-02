import Link from "next/link";
import { SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="container-page grid gap-8 py-12 md:grid-cols-4">
        <div>
          <div className="text-lg font-extrabold tracking-tight text-slate-900">
            NEXUS<span className="text-brand-600"> LEARNING</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-slate-500">{SITE.tagline}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-900">Courses</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-500">
            <li><Link href="/pw" className="hover:text-brand-600">JEE</Link></li>
            <li><Link href="/pw" className="hover:text-brand-600">NEET</Link></li>
            <li><Link href="/pw" className="hover:text-brand-600">GATE</Link></li>
            <li><Link href="/pw" className="hover:text-brand-600">UPSC</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-900">Company</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-500">
            <li><Link href="/pw" className="hover:text-brand-600">About</Link></li>
            <li><Link href="/pw" className="hover:text-brand-600">Careers</Link></li>
            <li><Link href="/pw" className="hover:text-brand-600">Contact</Link></li>
            <li><Link href="/pw" className="hover:text-brand-600">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-900">Download app</h4>
          <p className="mt-3 text-sm text-slate-500">
            Learn on the go with the NEXUS Learning app — live classes, notes &
            tests in your pocket.
          </p>
          <button className="btn-primary mt-4">Get the app</button>
        </div>
      </div>
      <div className="border-t border-slate-100 py-5">
        <p className="container-page text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {SITE.name}. A community-built clone for
          demonstration. Not affiliated with the original brand.
        </p>
      </div>
    </footer>
  );
}
