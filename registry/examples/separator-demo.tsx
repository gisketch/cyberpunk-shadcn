import { Separator } from "@/components/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm space-y-4">
      <div className="text-sm">Above separator</div>
      <Separator />
      <div className="text-sm">Below separator</div>
    </div>
  )
}
