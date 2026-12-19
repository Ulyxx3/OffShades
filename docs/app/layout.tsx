import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Head } from 'nextra/components'
import type { ReactNode } from 'react'

import { assetPath } from '@/lib/assets'
import 'nextra-theme-docs/style.css'
import './global.css'

const akiraFont = localFont({
  src: './fonts/AkiraExpanded.otf',
  weight: '800 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-akira',
})

export const metadata: Metadata = {
  title: {
    default: 'OffShades — Custom Minecraft Shaderpack',
    template: '%s | OffShades Docs',
  },
  description:
    'A custom Minecraft shaderpack blending the vanilla-faithful clarity of Complementary Reimagined with the atmospheric richness of Photon Shaders. Compatible with Iris, Distant Horizons, and Voxy.',
  authors: [{ name: 'Ulyxx3' }],
  keywords: [
    'OffShades',
    'Minecraft',
    'Shaderpack',
    'Iris',
    'OptiFine',
    'Distant Horizons',
    'Voxy',
    'GLSL',
    'Documentation',
  ],
  openGraph: {
    type: 'website',
    title: 'OffShades — Minecraft Shaderpack',
    description:
      'Vanilla block feel elevated by rich atmospheric scattering & warm cinematic skies.',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={akiraFont.variable}
      suppressHydrationWarning
    >
      <Head backgroundColor={{ dark: '#0a0c10', light: '#ffffff' }}>
        <link rel="icon" type="image/png" href={assetPath('/assets/sunrise.png')} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#0a0c10" />
      </Head>
      <body>{children}</body>
    </html>
  )
}
