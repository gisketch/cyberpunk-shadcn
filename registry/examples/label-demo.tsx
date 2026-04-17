import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export default function LabelDemo() {
  return (
    <div className="grid w-full max-w-sm items-center gap-2">
      <Label htmlFor="operator">
        Operator Callsign
        <span className="ml-auto text-text-low/50 text-[10px]">OPTIONAL</span>
      </Label>
      <Input id="operator" type="text" placeholder="ECHO-9" />
    </div>
  )
}

