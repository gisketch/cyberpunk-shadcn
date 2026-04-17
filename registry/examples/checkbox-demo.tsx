"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export default function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="encrypt" defaultChecked />
        <Label htmlFor="encrypt" className="cursor-pointer">
          Encrypt Transmission
        </Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="sweep" />
        <Label htmlFor="sweep" className="cursor-pointer">
          Auto-Sweep Sector
        </Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="silent" disabled />
        <Label htmlFor="silent" className="cursor-pointer">
          Silent Mode (Disabled)
        </Label>
      </div>
    </div>
  )
}

