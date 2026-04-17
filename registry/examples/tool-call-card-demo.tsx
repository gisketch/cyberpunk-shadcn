"use client"

import { RadarIcon } from "lucide-react"

import { ToolCallCard } from "@/components/ui/tool-call-card"

export default function ToolCallCardDemo() {
  return (
    <div className="w-full max-w-xl bg-surface-sunken bg-tactical-grid p-6">
      <ToolCallCard
        title="SHERLOCK_SCAN_V2"
        status="live"
        icon={<RadarIcon className="size-4 text-brand-core" />}
      >
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="border border-line-soft/20 bg-surface-sunken p-2">
            <span className="mb-1 block font-heading text-[10px] uppercase tracking-widest text-text-low">
              Target Node
            </span>
            <span className="font-mono text-text-high">
              Alpha-7 (192.168.1.105)
            </span>
          </div>
          <div className="border border-line-soft/20 bg-surface-sunken p-2">
            <span className="mb-1 block font-heading text-[10px] uppercase tracking-widest text-text-low">
              Operation
            </span>
            <span className="font-mono text-brand-core">
              Deep_Heuristic_Scan
            </span>
          </div>
        </div>

        <ul className="space-y-1 font-mono text-xs text-text-low">
          <li className="flex items-center justify-between">
            <span>[MODULE_A] Packet Analysis...</span>
            <span className="text-brand-core">DONE</span>
          </li>
          <li className="flex items-center justify-between">
            <span>[MODULE_B] Memory Dump Inspection...</span>
            <span className="text-brand-core">DONE</span>
          </li>
          <li className="flex items-center justify-between border-l border-brand-core bg-surface-panel-strong px-1 py-0.5">
            <span>[MODULE_C] Rootkit Detection...</span>
            <span className="animate-pulse text-text-low">ACTIVE</span>
          </li>
        </ul>

        <div className="border border-line-soft/30 bg-surface-sunken p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-heading text-xs uppercase tracking-widest text-brand-core">
              ANALYZING HEURISTICS...
            </span>
            <span className="font-mono text-xs text-text-low">64%</span>
          </div>
          <div className="relative h-[2px] w-full overflow-hidden bg-line-soft/30">
            <div className="absolute inset-y-0 left-0 w-[30%] bg-brand-core shadow-[0_0_10px_var(--brand-core)]" />
          </div>
        </div>
      </ToolCallCard>
    </div>
  )
}
