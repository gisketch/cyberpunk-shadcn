"use client"

import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"

export default function ButtonGroupDemo() {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-heading text-[10px] uppercase tracking-widest text-text-low">
        SYS_POWER / OUTPUT LEVEL
      </p>
      <ButtonGroup defaultValue="nominal" className="w-full max-w-md">
        <ButtonGroupItem value="min">MIN</ButtonGroupItem>
        <ButtonGroupItem value="nominal">NOMINAL</ButtonGroupItem>
        <ButtonGroupItem value="max">MAX</ButtonGroupItem>
      </ButtonGroup>
    </div>
  )
}
