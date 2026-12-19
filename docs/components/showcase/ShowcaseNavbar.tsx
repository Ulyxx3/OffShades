'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import {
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

export function ShowcaseNavbar({ variant = 'home' }: { variant?: 'home' | 'gallery' }) {
  const [scrolled, setScrolled] = useState(variant === 'gallery')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('time-showcase')

  useEffect(() => {
    if (variant === 'gallery') {
      setScrolled(true)
      return
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = document.querySelectorAll('section[id]')
      const scrollPos = window.scrollY + 220
      let current = 'time-showcase'
      sections.forEach((section) => {
        const el = section as HTMLElement
        if (scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          current = el.getAttribute('id') ?? current
        }
      })
      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [variant])

  const closeMobile = () => setMobileOpen(false)

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="container nav-container">
        <Link href={variant === 'home' ? '#hero' : '/'} className="nav-brand">
          OFFSHADES
        </Link>

        {variant === 'home' && (
          <ul className={`nav-links${mobileOpen ? ' mobile-open' : ''}`}>
            <li>
              <a
                href="#time-showcase"
                className={`nav-link${activeSection === 'time-showcase' ? ' active' : ''}`}
                onClick={closeMobile}
              >
                Time Cycle
              </a>
            </li>
            <li>
              <Link href="/gallery" className="nav-link" onClick={closeMobile}>
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/docs" className="nav-link" onClick={closeMobile}>
                Documentation
              </Link>
            </li>
            <li>
              <a
                href="#artistic-direction"
                className={`nav-link${activeSection === 'artistic-direction' ? ' active' : ''}`}
                onClick={closeMobile}
              >
                Artistic Vision
              </a>
            </li>
            <li>
              <a
                href="#inspirations"
                className={`nav-link${activeSection === 'inspirations' ? ' active' : ''}`}
                onClick={closeMobile}
              >
                Inspirations
              </a>
            </li>
            <li>
              <a
                href="#installation"
                className={`nav-link${activeSection === 'installation' ? ' active' : ''}`}
                onClick={closeMobile}
              >
                Installation
              </a>
            </li>
          </ul>
        )}

        <div className="nav-actions">
          {variant === 'gallery' && (
            <>
              <Link
                href="/"
                className="nav-link"
                style={{
                  fontWeight: 600,
                  color: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                Back to Home
              </Link>
              <Link
                href="/docs"
                className="nav-link"
                style={{ fontWeight: 500 }}
              >
                Docs
              </Link>
            </>
          )}

          <a
            href={RELEASE_DOWNLOAD_URL}
            download={`OffShades_${RELEASE_VERSION}.zip`}
            className="btn btn-primary"
            style={{ padding: '0.45rem 1.15rem', fontSize: '0.85rem' }}
          >
            Download v{RELEASE_VERSION}
          </a>

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github-btn"
          >
            <GitHubIcon />
            <span>GitHub</span>
          </a>

          {variant === 'home' && (
            <button
              type="button"
              className="mobile-toggle"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
