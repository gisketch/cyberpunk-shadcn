"use client"

import { KeyIcon, RouteIcon, ShieldOffIcon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export default function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="outline">NODE_ID: 77A-9</Button>}
      />
      <DropdownMenuContent>
        <DropdownMenuLabel>CONTEXT_ACTIONS</DropdownMenuLabel>
        <DropdownMenuItem>
          <KeyIcon />
          Decrypt
        </DropdownMenuItem>
        <DropdownMenuItem>
          <RouteIcon />
          Trace Route
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <ShieldOffIcon />
          Isolate
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

