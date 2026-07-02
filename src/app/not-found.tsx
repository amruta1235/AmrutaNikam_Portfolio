import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-slate-100">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-white">Page not found</h1>
      <p className="mt-4 max-w-md text-lg text-slate-400">The page you are looking for might have been moved or removed.</p>
      <Link href="/" className="mt-8 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200">Return home</Link>
    </main>
  );
}
