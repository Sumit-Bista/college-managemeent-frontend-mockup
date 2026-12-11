import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 px-4">
      <div className="grid justify-items-center gap-3 text-center">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          404
        </p>
        <h1 className="text-xl font-semibold text-slate-900">Page not found</h1>
        <p className="text-sm text-slate-600">
          The page you requested could not be found.
        </p>
        <Link
          href="/"
          className="mt-2 rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
