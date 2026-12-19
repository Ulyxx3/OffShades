import Link from 'next/link'

import { CopyBox } from '@/components/showcase/CopyBox'
import { ScrollRevealInit } from '@/components/showcase/ScrollRevealInit'
import { ShowcaseNavbar } from '@/components/showcase/ShowcaseNavbar'
import { TimeSlider } from '@/components/showcase/TimeSlider'
import {
  assetPath,
  GITHUB_LICENSE_URL,
  GITHUB_REPO_URL,
  RELEASE_DOWNLOAD_URL,
  RELEASE_VERSION,
} from '@/lib/assets'

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export default function HomePage() {
  return (
    <>
      <ScrollRevealInit />
      <ShowcaseNavbar variant="home" />

      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="hero-bg-layer">
          <img
            src={assetPath('/assets/sunrise.png')}
            alt="OffShades Sunrise Panorama"
            className="hero-bg-image"
          />
          <div className="hero-vignette" />
        </div>

        <div className="hero-container">
          <div className="hero-title-stage reveal-on-scroll revealed">
            <h1 className="hero-title">OFFSHADES</h1>
          </div>

          <p className="hero-tagline reveal-on-scroll revealed">
            A custom Minecraft shaderpack built from scratch — blending the vanilla-faithful style of{' '}
            <strong>Complementary Reimagined</strong> with the atmospheric richness of{' '}
            <strong>Photon Shaders</strong>.
          </p>

          <div className="hero-cta-group reveal-on-scroll revealed">
            <a
              href={RELEASE_DOWNLOAD_URL}
              download={`OffShades_${RELEASE_VERSION}.zip`}
              className="btn btn-primary"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download OffShades v{RELEASE_VERSION} (.zip)
            </a>

            <Link href="/docs" className="btn btn-secondary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
              Read the Docs
            </Link>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <GitHubIcon />
              View on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* 24-Hour Cycle Showcase */}
      <section className="showcase-section" id="time-showcase">
        <div className="container-wide">
          <div className="section-header reveal-on-scroll">
            <span className="section-tag">24-Hour Lighting Cycle</span>
            <h2 className="section-title">Day to Midnight Transitions</h2>
            <p className="section-desc">
              Compare the exact same in-game viewpoint captured across 4 distinct times of day.
              Slide smoothly or click any stop to cross-fade lighting, sky scattering, and celestial illumination.
            </p>
          </div>

          <TimeSlider />
        </div>
      </section>

      {/* Showcase Gallery Teaser */}
      <section className="gallery-teaser-section" id="gallery">
        <div className="container">
          <div className="section-header reveal-on-scroll">
            <span className="section-tag">Captures &amp; Dimensions</span>
            <h2 className="section-title">Atmospheric Environments</h2>
            <p className="section-desc">
              OffShades delivers distinctive visual identities across all Minecraft dimensions.
              Explore the complete gallery to view every capture in high resolution.
            </p>
          </div>

          <div className="gallery-teaser-grid">
            <div className="teaser-card reveal-on-scroll">
              <img
                src={assetPath('/assets/nether_forest_and_fortress.png')}
                alt="Nether Warped Forest and Fortress"
                loading="lazy"
              />
              <div className="teaser-overlay">
                <span className="teaser-badge">The Nether</span>
                <h3 className="teaser-title">Warped Forest &amp; Fortress</h3>
                <p className="teaser-desc">
                  Volumetric smoke, atmospheric biome fog, and turbulent lava flows.
                </p>
              </div>
            </div>

            <div className="teaser-card reveal-on-scroll">
              <img
                src={assetPath('/assets/end_city.png')}
                alt="The End Dimension"
                loading="lazy"
              />
              <div className="teaser-overlay">
                <span className="teaser-badge">The End</span>
                <h3 className="teaser-title">Cosmic Solar System</h3>
                <p className="teaser-desc">
                  Iteration-inspired void atmosphere featuring complete planetary celestial bodies.
                </p>
              </div>
            </div>

            <div className="teaser-card reveal-on-scroll">
              <img
                src={assetPath('/assets/ancient_city.png')}
                alt="Ancient City Deep Dark"
                loading="lazy"
              />
              <div className="teaser-overlay">
                <span className="teaser-badge">Underground</span>
                <h3 className="teaser-title">Ancient City Sculk</h3>
                <p className="teaser-desc">
                  Balanced local emissive lighting and dark cavern scattering.
                </p>
              </div>
            </div>
          </div>

          <div className="teaser-cta-box reveal-on-scroll">
            <Link
              href="/gallery"
              className="btn btn-primary"
              style={{ padding: '1rem 2.25rem', fontSize: '1.05rem' }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              Explore All Captures in Full Resolution (Gallery) →
            </Link>
          </div>
        </div>
      </section>

      {/* Artistic Direction */}
      <section className="features-section" id="artistic-direction">
        <div className="container">
          <div className="section-header reveal-on-scroll">
            <span className="section-tag">Artistic Direction</span>
            <h2 className="section-title">Core Aesthetic Pillars</h2>
            <p className="section-desc">
              OffShades is designed with clear artistic goals to maximize immersion without losing
              Minecraft&apos;s blocky identity.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card reveal-on-scroll">
              <div className="feature-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="9" y1="21" x2="9" y2="9" />
                </svg>
              </div>
              <h3 className="feature-title">Terrain</h3>
              <p className="feature-desc">
                Authentic vanilla block feel with high readability, balanced ambient occlusion, and crisp textures.
              </p>
            </div>

            <div className="feature-card reveal-on-scroll">
              <div className="feature-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                </svg>
              </div>
              <h3 className="feature-title">Sky &amp; Atmosphere</h3>
              <p className="feature-desc">
                Soft atmospheric scattering, rich warm sunrises and sunsets, coupled with vanilla aesthetic clouds.
              </p>
            </div>

            <div className="feature-card reveal-on-scroll">
              <div className="feature-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                </svg>
              </div>
              <h3 className="feature-title">Water</h3>
              <p className="feature-desc">
                Clear, semi-realistic water with Snell&apos;s window refraction, contact foam, animated caustics, not hyper-realist.
              </p>
            </div>

            <div className="feature-card reveal-on-scroll">
              <div className="feature-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a10 10 0 0 0 0 20v-20z" />
                </svg>
              </div>
              <h3 className="feature-title">Shadows</h3>
              <p className="feature-desc">
                Sharp nearby contact shadows with natural penumbra softening at distance for cinematic depth.
              </p>
            </div>

            <div className="feature-card reveal-on-scroll">
              <div className="feature-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h3 className="feature-title">Bloom</h3>
              <p className="feature-desc">
                Subtle, natural glow on torches, lanterns, lava, and sculk emissives without overwhelming blinding flare.
              </p>
            </div>

            <div className="feature-card reveal-on-scroll">
              <div className="feature-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                </svg>
              </div>
              <h3 className="feature-title">Clouds</h3>
              <p className="feature-desc">
                Slightly volumetric yet strictly geometric cubic clouds inspired by Complementary Reimagined with stable world shadows.
              </p>
            </div>

            <div className="feature-card reveal-on-scroll">
              <div className="feature-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                </svg>
              </div>
              <h3 className="feature-title">The Nether</h3>
              <p className="feature-desc">
                Solas Shader inspired volumetric fog, dynamic per-biome lighting across 5 biomes, and procedural cross-current lava.
              </p>
            </div>

            <div className="feature-card reveal-on-scroll">
              <div className="feature-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
                </svg>
              </div>
              <h3 className="feature-title">The End</h3>
              <p className="feature-desc">
                Iteration-inspired cosmic void featuring a complete celestial planetary system instead of a solitary ring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inspirations & Lineage */}
      <section className="inspirations-section" id="inspirations">
        <div className="container">
          <div className="section-header reveal-on-scroll">
            <span className="section-tag">Lineage &amp; Credits</span>
            <h2 className="section-title">Standing on the Shoulders of Giants</h2>
            <p className="section-desc">
              OffShades is developed from the codebase and artistic philosophy of iconic shaderpacks in the community.
            </p>
          </div>

          <div className="inspirations-grid">
            <div className="insp-card reveal-on-scroll">
              <div className="insp-header">
                <span className="insp-role">Visual Style &amp; Clouds</span>
                <h3 className="insp-title">
                  Complementary Reimagined
                  <a href="https://www.complementary.dev/shaders/" target="_blank" rel="noopener noreferrer" title="Visit Website">
                    <ExternalIcon />
                  </a>
                </h3>
              </div>
              <p className="insp-desc">
                Vanilla-friendly lighting, balanced natural colors, cubic volumetric clouds, water surface mechanics, and rock-solid configurability.
              </p>
              <div className="insp-links">
                <a href="https://www.complementary.dev/shaders/" target="_blank" rel="noopener noreferrer" className="insp-chip">Website</a>
              </div>
            </div>

            <div className="insp-card reveal-on-scroll">
              <div className="insp-header">
                <span className="insp-role">Pipeline &amp; Atmosphere</span>
                <h3 className="insp-title">
                  Photon Shaders
                  <a href="https://github.com/RRe36/PhotonShader" target="_blank" rel="noopener noreferrer" title="View GitHub">
                    <ExternalIcon />
                  </a>
                </h3>
              </div>
              <p className="insp-desc">
                Base Photon v1.3b deferred rendering pipeline, physical atmospheric scattering, detailed exposure, and cinematic weather systems.
              </p>
              <div className="insp-links">
                <a href="https://github.com/RRe36/PhotonShader" target="_blank" rel="noopener noreferrer" className="insp-chip">GitHub</a>
              </div>
            </div>

            <div className="insp-card reveal-on-scroll">
              <div className="insp-header">
                <span className="insp-role">Nether &amp; Volumetrics</span>
                <h3 className="insp-title">
                  Solas Shader
                  <a href="https://github.com/Septonious/Solas-Shader" target="_blank" rel="noopener noreferrer" title="View GitHub">
                    <ExternalIcon />
                  </a>
                </h3>
              </div>
              <p className="insp-desc">
                Stylized fantasy lighting, colored light propagation, expressive skies, 3D volumetric smoke, and fluid Nether lava flows.
              </p>
              <div className="insp-links">
                <a href="https://github.com/Septonious/Solas-Shader" target="_blank" rel="noopener noreferrer" className="insp-chip">GitHub</a>
                <a href="https://modrinth.com/shader/solas-shader" target="_blank" rel="noopener noreferrer" className="insp-chip">Modrinth</a>
                <a href="https://www.curseforge.com/minecraft/shaders/solas-shader" target="_blank" rel="noopener noreferrer" className="insp-chip">CurseForge</a>
              </div>
            </div>

            <div className="insp-card reveal-on-scroll">
              <div className="insp-header">
                <span className="insp-role">End Atmosphere</span>
                <h3 className="insp-title">
                  IterationT / IterationRP
                  <a href="https://www.honski.net/library/minecraft/shaderpacks/iterationt/interationt.html" target="_blank" rel="noopener noreferrer" title="Author Page">
                    <ExternalIcon />
                  </a>
                </h3>
              </div>
              <p className="insp-desc">
                Restrained color grading, crisp celestial skybox rendering, and inspiring space aesthetics for the End dimension.
              </p>
              <div className="insp-links">
                <a href="https://www.honski.net/library/minecraft/shaderpacks/iterationt/interationt.html" target="_blank" rel="noopener noreferrer" className="insp-chip">Author Page</a>
                <a href="https://github.com/Erykuuu/IterationRp-SoczystaWolowina-edits" target="_blank" rel="noopener noreferrer" className="insp-chip">Community Mirror</a>
              </div>
            </div>
          </div>

          <div className="insp-note reveal-on-scroll">
            <strong>Note on Iteration:</strong> Iteration&apos;s original shaderpack is not maintained in an official public GitHub repository. Prefer the author&apos;s download page and treat third-party mirrors or patches as community resources.
          </div>
        </div>
      </section>

      {/* Compatibility & Installation */}
      <section className="install-section" id="installation">
        <div className="container">
          <div className="section-header reveal-on-scroll">
            <span className="section-tag">Get Started</span>
            <h2 className="section-title">Compatibility &amp; Installation</h2>
            <p className="section-desc">
              OffShades is free to download, with open source components, and compatible with Iris, OptiFine, and LOD distance mods.
            </p>
          </div>

          <div className="install-grid">
            <div className="compat-box reveal-on-scroll">
              <h3 className="compat-title">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 11.08 22 12 11.99 21.99 2 12 11.99 2.01 16.5 6.5" />
                </svg>
                System &amp; Mod Compatibility
              </h3>

              <div className="compat-list">
                <div className="compat-item">
                  <div className="compat-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <div>
                    <div className="compat-label">Shader Loader</div>
                    <div className="compat-value">Iris Shaders 1.7+ (Recommended) or OptiFine</div>
                  </div>
                </div>

                <div className="compat-item">
                  <div className="compat-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                  <div>
                    <div className="compat-label">LOD Distance Mods</div>
                    <div className="compat-value" style={{ color: '#ffffff', fontWeight: 600 }}>
                      Compatible with Distant Horizons &amp; Voxy
                    </div>
                  </div>
                </div>

                <div className="compat-item">
                  <div className="compat-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  </div>
                  <div>
                    <div className="compat-label">Minecraft Version</div>
                    <div className="compat-value">Minecraft 1.20+ (Java Edition)</div>
                  </div>
                </div>

                <div className="compat-item">
                  <div className="compat-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </div>
                  <div>
                    <div className="compat-label">Graphics Standard</div>
                    <div className="compat-value">OpenGL 4.0+ compliant GPU</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="steps-box reveal-on-scroll">
              <div className="steps-list">
                <div className="step-card">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4 className="step-title">Download OffShades</h4>
                    <p className="step-desc">
                      Grab the latest packaged zip release or read the full setup documentation.
                    </p>
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.6rem' }}>
                      <a
                        href={RELEASE_DOWNLOAD_URL}
                        download={`OffShades_${RELEASE_VERSION}.zip`}
                        className="btn btn-primary"
                        style={{ padding: '0.6rem 1.3rem', fontSize: '0.9rem' }}
                      >
                        Download OffShades v{RELEASE_VERSION} (.zip)
                      </a>
                      <Link
                        href="/docs/installation"
                        className="btn btn-secondary"
                        style={{ padding: '0.6rem 1.3rem', fontSize: '0.9rem' }}
                      >
                        Installation Guide
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="step-card">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4 className="step-title">Place in Shaderpacks Folder</h4>
                    <p className="step-desc">
                      Copy the folder (or <code>OffShades_{RELEASE_VERSION}.zip</code>) into your Minecraft shaderpacks directory:
                    </p>
                    <CopyBox text="%appdata%\.minecraft\shaderpacks\" />
                  </div>
                </div>

                <div className="step-card">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4 className="step-title">Enable in Video Settings</h4>
                    <p className="step-desc">In Minecraft, navigate to:</p>
                    <CopyBox
                      text="Options → Video Settings → Shader Packs → OffShades"
                      copyable={false}
                    />
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
                <CopyBox text="git clone https://github.com/Ulyxx3/OffShades.git" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">OFFSHADES</div>

            <ul className="footer-links">
              <li><a href="#hero">Overview</a></li>
              <li><a href="#time-showcase">Time Cycle</a></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/docs">Docs (EN)</Link></li>
              <li><Link href="/fr/docs">Docs (FR)</Link></li>
              <li><a href="#installation">Installation</a></li>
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
