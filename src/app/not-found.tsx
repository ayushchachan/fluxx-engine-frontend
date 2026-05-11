import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PageShell from "@/components/layout/PageShell";

/* ============================================================
   404 Not Found Page
   ============================================================ */
export default function NotFound() {
  return (
    <PageShell>
      <div className="flex flex-col items-center justify-center min-h-[60vh] py-24 px-6 text-center">
        <span className="text-7xl font-semibold text-slate-200 font-mono select-none mb-4">
          404
        </span>
        <h1 className="text-2xl font-semibold text-slate-900 mb-3">
          Page not found
        </h1>
        <p className="text-slate-600 max-w-md mb-8">
          The page you are looking for does not exist or has been moved. 
          Please check the URL or navigate back to our homepage.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition-colors"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </PageShell>
  );
}
