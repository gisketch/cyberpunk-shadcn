import type { ReactNode } from "react"

import { DocsShell } from "@/components/docs-shell"
import { getDocsNavigation } from "@/lib/docs"

export default function Layout({ children }: { children: ReactNode }) {
  const navigation = getDocsNavigation()

  return (
    <DocsShell navigation={navigation}>
      {children}
    </DocsShell>
  )
}
