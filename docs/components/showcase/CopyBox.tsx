'use client'

import { useState } from 'react'

export function CopyBox({ text, copyable = true }: { text: string; copyable?: boolean }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable in insecure context
    }
  }

  return (
    <div className="code-copy-box" style={copyable ? undefined : { color: '#ffffff' }}>
      <code>{text}</code>
      {copyable && (
        <button
          type="button"
          className="copy-btn"
          onClick={handleCopy}
          style={copied ? { background: 'rgba(255, 255, 255, 0.25)' } : undefined}
        >
          {copied ? (
            <>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy
            </>
          )}
        </button>
      )}
    </div>
  )
}
