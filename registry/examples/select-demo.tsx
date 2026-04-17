"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export default function SelectDemo() {
  return (
    <div className="flex flex-col gap-1.5 w-full max-w-xs">
      <Label>PROTOCOL_SELECT</Label>
      <Select defaultValue="alpha">
        <SelectTrigger>
          <SelectValue placeholder="SELECT_TARGET..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="alpha">ALPHA_ROUTING</SelectItem>
          <SelectItem value="beta">BETA_PROXY</SelectItem>
          <SelectItem value="gamma">GAMMA_NODE</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

