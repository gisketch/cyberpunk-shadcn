import { Badge } from "@/components/ui/badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge>Live Feed</Badge>
      <Badge variant="secondary">Offline</Badge>
      <Badge variant="destructive">Critical</Badge>
      <Badge variant="outline">Encrypted</Badge>
    </div>
  )
}
