import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-32 text-center sm:px-8">
      <h1 className="text-4xl font-semibold text-white">Page not found</h1>
      <p className="mt-4 text-slate-400">That page has moved or no longer exists.</p>
      <Link href="/" className="mt-8 inline-block text-accent-500 hover:text-accent-600">
        Return home →
      </Link>
    </section>
  );
}
