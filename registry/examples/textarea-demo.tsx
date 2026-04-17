import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function TextareaDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="mission-brief">MISSION_BRIEF</Label>
      <Textarea
        id="mission-brief"
        placeholder="Log encrypted transmission payload..."
      />
    </div>
  )
}
