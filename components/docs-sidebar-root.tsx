"use client"

import * as React from "react"
import { useRouter, usePathname } from "next/navigation"
import { Archive, FolderTree, Power, Radar, ScanSearch, TerminalSquare } from "lucide-react"

import {
  Sidebar,
  SidebarAction,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarItemIcon,
  SidebarItemIndicator,
  SidebarSubItem,
  SidebarSubmenu,
} from "@/components/ui/sidebar"
import type { DocsNavItem } from "@/lib/docs"

interface DocsSidebarRootProps {
  navigation: DocsNavItem[]
  onNavigate?: () => void
}

function toLabel(title: string) {
  return title.replace(/ /g, "_")
}

function hasActiveChild(item: DocsNavItem, pathname: string): boolean {
  if (item.type === "page") return pathname === item.href
  return item.children.some((child) => hasActiveChild(child, pathname))
}

function renderSubItem(
  item: DocsNavItem,
  pathname: string,
  onNavigate?: () => void
): React.ReactNode {
  if (item.type === "page") {
    const active = pathname === item.href

    return (
      <SidebarSubItem
        key={item.href}
        active={active}
        href={item.href}
        onClick={onNavigate}
      >
        <SidebarItemIcon>
          <TerminalSquare className="size-4" />
        </SidebarItemIcon>
        <span>{toLabel(item.title)}</span>
        {active ? <SidebarItemIndicator /> : null}
      </SidebarSubItem>
    )
  }

  return (
    <React.Fragment key={item.slug.join("/") || item.title}>
      <SidebarSubItem
        active={hasActiveChild(item, pathname)}
        href="#"
        onClick={(event) => event.preventDefault()}
      >
        <SidebarItemIcon>
          <FolderTree className="size-4" />
        </SidebarItemIcon>
        <span>{toLabel(item.title)}</span>
      </SidebarSubItem>
      <SidebarSubmenu>
        {item.children.map((child) => renderSubItem(child, pathname, onNavigate))}
      </SidebarSubmenu>
    </React.Fragment>
  )
}

function renderItem(
  item: DocsNavItem,
  pathname: string,
  onNavigate?: () => void
): React.ReactNode {
  if (item.type === "page") {
    const active = pathname === item.href

    return (
      <SidebarItem
        key={item.href}
        active={active}
        href={item.href}
        onClick={onNavigate}
      >
        <SidebarItemIcon>
          <Radar className="size-5" />
        </SidebarItemIcon>
        <span>{toLabel(item.title)}</span>
        {active ? <SidebarItemIndicator /> : null}
      </SidebarItem>
    )
  }

  const active = hasActiveChild(item, pathname)

  return (
    <React.Fragment key={item.slug.join("/") || item.title}>
      <SidebarItem
        active={active}
        href="#"
        onClick={(event) => event.preventDefault()}
      >
        <SidebarItemIcon>
          <FolderTree className="size-5" />
        </SidebarItemIcon>
        <span>{toLabel(item.title)}</span>
        {active ? <SidebarItemIndicator /> : null}
      </SidebarItem>
      <SidebarSubmenu>
        {item.children.map((child) => renderSubItem(child, pathname, onNavigate))}
      </SidebarSubmenu>
    </React.Fragment>
  )
}

export function DocsSidebarRoot({
  navigation,
  onNavigate,
}: DocsSidebarRootProps) {
  const pathname = usePathname()
  const router = useRouter()

  return (
    <Sidebar className="h-full w-full">
      <SidebarHeader>
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center border border-line-soft/30 bg-surface-panel-strong text-brand">
            <ScanSearch className="size-4" />
          </div>
          <div>
            <h2 className="cp-tactical-label text-xs font-bold text-brand">
              Cyberpunk_UI
            </h2>
            <p className="cp-tactical-label text-[10px] text-text-low">
              Docs_Network
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          {navigation.map((item) => renderItem(item, pathname, onNavigate))}
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarAction
          onClick={() => {
            onNavigate?.()
            router.push("/docs/components/sidebar")
          }}
        >
          Open_Sidebar
        </SidebarAction>

        <div className="flex flex-col gap-1 border-t border-line-soft/15 pt-4">
          <SidebarItem href="/" size="sm" onClick={onNavigate}>
            <SidebarItemIcon>
              <Archive className="size-4" />
            </SidebarItemIcon>
            <span>Home</span>
          </SidebarItem>
          <SidebarItem href="/docs/installation" size="sm" onClick={onNavigate}>
            <SidebarItemIcon>
              <Power className="size-4" />
            </SidebarItemIcon>
            <span>Install</span>
          </SidebarItem>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
