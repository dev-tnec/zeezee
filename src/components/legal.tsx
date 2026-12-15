// Shared layout for the legal pages (terms, privacy, refunds): minimal header
// with brand, readable prose column, and a footer linking all three policies.
import Link from "next/link";
import { PaperPlaneTilt } from "@phosphor-icons/react";
import { BRAND_NAME } from "@/lib/brand";
import { Seo } from "@/components/seo";

export const LEGAL_UPDATED = "December 15, 2026";

export function LegalLayout({
  title,
  description,
  path,
  children,
}: {
  title: string;
  description: string;
  path: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-slate-900">
      <Seo title={title} description={description} path={path} />
      <header className="border-b border-slate-200 bg-white/70">
        <nav className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-700 text-white">
              <PaperPlaneTilt size={18} weight="fill" />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight">{BRAND_NAME}</span>
          </Link>
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-900">Back to home</Link>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-14">
        <h1 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: {LEGAL_UPDATED}</p>
        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-600">{children}</div>
      </main>
      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-6 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/terms" className="hover:text-slate-900">Terms</Link>
            <Link href="/privacy" className="hover:text-slate-900">Privacy</Link>
            <Link href="/refunds" className="hover:text-slate-900">Refunds</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-lg font-bold tracking-tight text-slate-900">{heading}</h2>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  );
}
