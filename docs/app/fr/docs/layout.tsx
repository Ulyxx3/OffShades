import type { ReactNode } from 'react'
import { DocsShell } from '@/components/docs/DocsShell'

export default async function FrDocsLayout({ children }: { children: ReactNode }) {
  return <DocsShell locale="fr">{children}</DocsShell>
}
