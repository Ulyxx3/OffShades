import Link from 'next/link'
import { getPageMap } from 'nextra/page-map'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import type { ReactNode } from 'react'

import { LanguageSwitcher } from '@/components/docs/LanguageSwitcher'
import {
  GITHUB_REPO_URL,
  RELEASE_DOWNLOAD_URL,
  RELEASE_VERSION,
} from '@/lib/assets'

export async function DocsShell({
  locale,
  children,
}: {
  locale: 'en' | 'fr'
  children: ReactNode
}) {
  const isFr = locale === 'fr'
  const pageMap = await getPageMap(isFr ? '/fr/docs' : '/docs')

  const navbar = (
    <Navbar
      logo={
        <span className="offshades-brand-mark text-base tracking-wider">
          OFFSHADES
        </span>
      }
      logoLink="/"
      projectLink={GITHUB_REPO_URL}
    >
      <Link
        href="/"
        className="text-sm font-medium text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white transition-colors"
      >
        {isFr ? 'Accueil' : 'Home'}
      </Link>
      <Link
        href="/gallery"
        className="text-sm font-medium text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white transition-colors"
      >
        {isFr ? 'Galerie' : 'Gallery'}
      </Link>
      <a
        href={RELEASE_DOWNLOAD_URL}
        className="text-sm font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400 dark:hover:text-orange-300 transition-colors"
      >
        v{RELEASE_VERSION}
      </a>
      <LanguageSwitcher locale={locale} />
    </Navbar>
  )

  const footer = (
    <Footer>
      <div className="flex flex-col sm:flex-row w-full items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
        <span>
          © {new Date().getFullYear()} Ulyxx3 &amp; Upstream Authors — OffShades Shaderpack (Custom Multi-License).
        </span>
        <span>
          {isFr
            ? 'Compatible Iris 1.7+, OptiFine, Distant Horizons & Voxy'
            : 'Compatible with Iris 1.7+, OptiFine, Distant Horizons & Voxy'}
        </span>
      </div>
    </Footer>
  )

  return (
    <Layout
      navbar={navbar}
      footer={footer}
      pageMap={pageMap}
      docsRepositoryBase={`${GITHUB_REPO_URL}/tree/main/docs`}
      sidebar={{ defaultMenuCollapseLevel: 1 }}
      editLink={isFr ? 'Modifier cette page sur GitHub' : 'Edit this page on GitHub'}
      feedback={{
        content: isFr ? 'Des questions ? Signaler un souci' : 'Question? Give us feedback',
      }}
      toc={{
        title: isFr ? 'Sur cette page' : 'On This Page',
        backToTop: isFr ? 'Haut de page' : 'Scroll to top',
      }}
    >
      {children}
    </Layout>
  )
}
