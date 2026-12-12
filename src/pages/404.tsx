import Link from "next/link";
import { Seo } from "@/components/seo";
import { BRAND_NAME } from "@/lib/brand";

// Branded 404 - an error page gains nothing from search, so noindex.
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <Seo title="Page not found" noindex />
      <p className="font-mono-data text-xs font-semibold uppercase tracking-widest text-green-600">404</p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        The address you opened does not exist. Go back to the {BRAND_NAME} home page to continue.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center rounded-lg bg-green-600 px-4 text-sm font-semibold text-white transition hover:bg-green-700"
      >
        Back to home
      </Link>
    </div>
  );
}
