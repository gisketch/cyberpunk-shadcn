import { Button } from "@/components/ui/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>Execute</Button>
      <Button variant="ghost">Analyze</Button>
      <Button variant="destructive">Terminate</Button>
      <Button variant="secondary">Queue Sync</Button>
      <Button variant="outline">Open Channel</Button>
      <Button variant="link">Read Log</Button>
    </div>
  )
}
