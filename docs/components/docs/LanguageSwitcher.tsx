'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function LanguageSwitcher({ locale }: { locale: 'en' | 'fr' }) {
  const pathname = usePathname() ?? (locale === 'fr' ? '/fr/docs' : '/docs')

  const normalized = pathname.endsWith('/') && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname

  let enHref = '/docs'
  let frHref = '/fr/docs'

  if (normalized.startsWith('/fr/docs')) {
    const rest = normalized.slice('/fr/docs'.length)
    enHref = `/docs${rest}`
    frHref = normalized
  } else if (normalized.startsWith('/docs')) {
    const rest = normalized.slice('/docs'.length)
    enHref = normalized
    frHref = `/fr/docs${rest}`
  }

  return (
    <div
      className="inline-flex items-center rounded-full border border-black/15 dark:border-white/15 bg-black/5 dark:bg-white/5 p-0.5 text-xs font-semibold"
      aria-label="Language switcher"
    >
      <Link
        href={enHref}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          locale === 'en'
            ? 'bg-orange-500 text-white shadow-sm'
            : 'text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white'
        }`}
      >
        EN
      </Link>
      <Link
        href={frHref}
        className={`px-2.5 py-1 rounded-full transition-colors ${
          locale === 'fr'
            ? 'bg-orange-500 text-white shadow-sm'
            : 'text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white'
        }`}
      >
        FR
      </Link>
    </div>
  )
}
