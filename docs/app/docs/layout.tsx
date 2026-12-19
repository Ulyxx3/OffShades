import type { ReactNode } from 'react'
import { DocsShell } from '@/components/docs/DocsShell'

export default async function EnDocsLayout({ children }: { children: ReactNode }) {
  return <DocsShell locale="en">{children}</DocsShell>
}
