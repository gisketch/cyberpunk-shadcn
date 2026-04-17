import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InputDemo() {
  return (
    <div className="grid w-full max-w-sm items-center gap-4">
      <div className="grid gap-2">
        <Label htmlFor="target">
          Target Designation
          <span className="text-signal-alert ml-auto">*</span>
        </Label>
        <Input id="target" type="text" defaultValue="ALPHA-TANGO-09" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="freq">Broadcast Frequency</Label>
        <Input id="freq" type="text" placeholder="ENTER_FREQUENCY_MHZ" />
      </div>
    </div>
  )
}

