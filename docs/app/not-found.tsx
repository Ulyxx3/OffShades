import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#0a0c10] text-gray-100 px-6 text-center">
      <p className="offshades-brand-mark text-sm text-orange-400 tracking-[0.2em] mb-4">
        OFFSHADES
      </p>
      <h1 className="text-6xl font-bold tracking-tight mb-4">404</h1>
      <p className="text-gray-400 max-w-md mb-8">
        This page could not be found. Return to the showcase or browse the shader documentation.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="px-5 py-2.5 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white font-semibold hover:brightness-110 transition"
        >
          Home
        </Link>
        <Link
          href="/docs"
          className="px-5 py-2.5 rounded-lg bg-white/10 border border-white/15 text-white font-medium hover:bg-white/15 transition"
        >
          Docs (EN)
        </Link>
        <Link
          href="/fr/docs"
          className="px-5 py-2.5 rounded-lg bg-white/10 border border-white/15 text-white font-medium hover:bg-white/15 transition"
        >
          Docs (FR)
        </Link>
      </div>
    </main>
  )
}
