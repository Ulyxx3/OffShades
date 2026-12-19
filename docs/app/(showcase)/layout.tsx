import type { ReactNode } from 'react'
import './showcase.css'

export default function ShowcaseLayout({ children }: { children: ReactNode }) {
  return <div className="offshades-showcase">{children}</div>
}
