"use client"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"

export default function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost">SAT-ORBITAL-X9</Button>} />
      <TooltipContent>REQ_CLEARANCE_LVL_3</TooltipContent>
    </Tooltip>
  )
}

