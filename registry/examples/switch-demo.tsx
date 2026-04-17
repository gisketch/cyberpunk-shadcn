"use client"

import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export default function SwitchDemo() {
  return (
    <div className="flex flex-col gap-4 p-5 bg-surface-panel border border-line-soft/15 corner-brackets max-w-sm">
      <div className="flex flex-col gap-1">
        <p className="font-heading text-[10px] text-text-low uppercase tracking-widest">
          PROTO_01
        </p>
        <h4 className="font-heading text-base font-bold uppercase text-text-high">
          Auto-Targeting
        </h4>
      </div>
      <div className="flex items-center justify-between border-t border-line-soft/10 pt-4">
        <Label htmlFor="auto-targeting" className="text-brand-core">
          ACTIVE
        </Label>
        <Switch id="auto-targeting" defaultChecked />
      </div>
      <div className="flex items-center justify-between">
        <Label htmlFor="silent-running">STANDBY</Label>
        <Switch id="silent-running" />
      </div>
    </div>
  )
}

