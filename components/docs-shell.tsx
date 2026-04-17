"use client"

import Link from "next/link"

import { DocsSidebarRoot } from "@/components/docs-sidebar-root"
import type { DocsNavItem } from "@/lib/docs"

interface DocsShellProps {
  navigation: DocsNavItem[]
  children: React.ReactNode
}

export function DocsShell({ navigation, children }: DocsShellProps) {
  return (
    <div className="cp-docs-shell">
      <header className="cp-docs-topbar">
        <Link href="/" className="cp-tactical-label text-sm font-bold text-brand">
          Cyberpunk_UI
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/docs/installation"
            className="cp-tactical-label text-[10px] text-text-low"
          >
            Install
          </Link>
        </div>
      </header>

      <div className="cp-docs-layout">
        <aside className="border-b border-line-soft/15 md:border-r md:border-b-0">
          <DocsSidebarRoot navigation={navigation} />
        </aside>

        <main className="cp-docs-main">{children}</main>
      </div>
    </div>
  )
}
