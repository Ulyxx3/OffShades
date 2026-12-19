import type { Metadata } from 'next'
import Link from 'next/link'

import { ScrollRevealInit } from '@/components/showcase/ScrollRevealInit'
import { ShowcaseNavbar } from '@/components/showcase/ShowcaseNavbar'
import { assetPath, GITHUB_LICENSE_URL, GITHUB_REPO_URL } from '@/lib/assets'

export const metadata: Metadata = {
  title: 'In-Game Gallery — OffShades',
  description:
    'Explore high-resolution in-game captures of OffShades across Overworld, Nether, and End dimensions.',
}

const CAPTURES = [
  {
    src: '/assets/sunset_original.png',
    alt: 'OffShades Sunset Panorama',
    badge: 'Overworld • Sunset',
    title: 'Golden Hour Horizon',
    desc: 'Natural Rayleigh and Mie atmospheric scattering over mountain forests and coastal oceans.',
  },
  {
    src: '/assets/nether_forest_and_fortress.png',
    alt: 'The Nether Warped Forest & Fortress',
    badge: 'The Nether',
    title: 'Warped Forest & Fortress',
    desc: 'Solas Shader V3.7b inspired 3D volumetric smoke plumes, turbulent fog, and dual cross-current lava.',
  },
  {
    src: '/assets/end_city.png',
    alt: 'The End Dimension and End City',
    badge: 'The End',
    title: 'Cosmic Skybox & End City',
    desc: 'Iteration-inspired void atmosphere featuring a complete planetary celestial system and clean reflections.',
  },
  {
    src: '/assets/ancient_city.png',
    alt: 'Ancient City Deep Dark',
    badge: 'Underground',
    title: 'Ancient City Deep Dark',
    desc: 'Delicate bloom on soul lanterns and sculk catalysts paired with deep cavern shadow softness.',
  },
  {
    src: '/assets/lush_cave.png',
    alt: 'Lush Caves Subterranean Oasis',
    badge: 'Underground',
    title: 'Lush Caves Oasis',
    desc: "Crystalline Snell's window water refraction, animated caustics, and delicate warmth from glow berries.",
  },
  {
    src: '/assets/sunrise.png',
    alt: 'Dawn Sunrise Shoreline',
    badge: 'Overworld • Dawn',
    title: 'Shoreline Sunrise',
    desc: 'Complementary Reimagined cubic volumetric clouds illuminated by warm early morning sunlight.',
  },
]

export default function GalleryPage() {
  return (
    <>
      <ScrollRevealInit />
      <ShowcaseNavbar variant="gallery" />

      <main className="container-wide" style={{ paddingTop: '100px' }}>
        <section className="gallery-page-header">
          <div className="container">
            <span className="section-tag">High-Resolution Captures</span>
            <h1 className="section-title">In-Game Gallery</h1>
            <p className="section-desc">
              Full-resolution in-game captures of OffShades running on Minecraft 1.20+ with Iris Shaders.
              Atmospheric scattering, volumetric godrays, and dedicated visual identities for each dimension.
            </p>
          </div>
        </section>

        <div className="gallery-page-grid">
          {CAPTURES.map((capture) => {
            const url = assetPath(capture.src)
            return (
              <article key={capture.src} className="fullscreen-capture-card reveal-on-scroll">
                <div className="capture-image-wrap">
                  <img src={url} alt={capture.alt} loading="lazy" />
                </div>
                <div className="capture-details-bar">
                  <div className="capture-info">
                    <span className="teaser-badge">{capture.badge}</span>
                    <h3>{capture.title}</h3>
                    <p>{capture.desc}</p>
                  </div>
                  <div className="capture-actions">
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ padding: '0.5rem 1.15rem', fontSize: '0.85rem' }}
                    >
                      Full Resolution (1080p)
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">OFFSHADES</div>

            <ul className="footer-links">
              <li><Link href="/">Overview</Link></li>
              <li><Link href="/#time-showcase">Time Cycle</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/docs">Docs (EN)</Link></li>
              <li><Link href="/fr/docs">Docs (FR)</Link></li>
              <li><Link href="/#installation">Installation</Link></li>
              <li>
                <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-bottom">
            <div>
              Copyright © Ulyxx3 &amp; Upstream Authors. Distributed under a{' '}
              <span className="footer-license">
                <a href={GITHUB_LICENSE_URL} target="_blank" rel="noopener noreferrer">
                  Custom Multi-License
                </a>
              </span>.
            </div>
            <div>Compatible with Iris 1.7+, OptiFine, Distant Horizons &amp; Voxy.</div>
          </div>
        </div>
      </footer>
    </>
  )
}
