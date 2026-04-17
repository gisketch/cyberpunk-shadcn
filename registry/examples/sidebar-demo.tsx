import {
  Archive,
  Eye,
  Grid2x2,
  LifeBuoy,
  Lock,
  Power,
  Radar,
  ScanSearch,
  TerminalSquare,
} from "lucide-react"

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

export default function SidebarDemo() {
  return (
    <div className="overflow-hidden border border-line-soft/15 bg-surface">
      <Sidebar className="w-full max-w-sm border-r-0">
        <SidebarHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center border border-line-soft/30 bg-surface-panel-strong text-brand">
              <ScanSearch className="size-4" />
            </div>
            <div>
              <h2 className="cp-tactical-label text-xs font-bold text-brand">
                Operator_01
              </h2>
              <p className="cp-tactical-label text-[10px] text-text-low">
                Sector_7G
              </p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarItem href="#">
              <SidebarItemIcon>
                <Eye className="size-5" />
              </SidebarItemIcon>
              <span>Surveillance</span>
            </SidebarItem>
            <SidebarItem href="#">
              <SidebarItemIcon>
                <Radar className="size-5" />
              </SidebarItemIcon>
              <span>Telemetry</span>
            </SidebarItem>
            <SidebarItem href="#">
              <SidebarItemIcon>
                <Lock className="size-5" />
              </SidebarItemIcon>
              <span>Encryption</span>
            </SidebarItem>
            <SidebarItem active href="#">
              <SidebarItemIcon>
                <Grid2x2 className="size-5" />
              </SidebarItemIcon>
              <span>Modules</span>
              <SidebarItemIndicator />
            </SidebarItem>
            <SidebarSubmenu>
              <SidebarSubItem href="#">
                <SidebarItemIcon>
                  <TerminalSquare className="size-4" />
                </SidebarItemIcon>
                <span>Sub-Module A</span>
              </SidebarSubItem>
              <SidebarSubItem href="#">
                <SidebarItemIcon>
                  <TerminalSquare className="size-4" />
                </SidebarItemIcon>
                <span>Sub-Module B</span>
              </SidebarSubItem>
            </SidebarSubmenu>
            <SidebarItem href="#">
              <SidebarItemIcon>
                <Archive className="size-5" />
              </SidebarItemIcon>
              <span>Archive</span>
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <SidebarAction>Initiate_Sweep</SidebarAction>

          <div className="flex flex-col gap-1 border-t border-line-soft/15 pt-4">
            <SidebarItem href="#" size="sm">
              <SidebarItemIcon>
                <LifeBuoy className="size-4" />
              </SidebarItemIcon>
              <span>Support</span>
            </SidebarItem>
            <SidebarItem href="#" size="sm">
              <SidebarItemIcon>
                <Power className="size-4" />
              </SidebarItemIcon>
              <span>Signout</span>
            </SidebarItem>
          </div>
        </SidebarFooter>
      </Sidebar>
    </div>
  )
}
