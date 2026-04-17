import { ScrollArea } from "@/components/ui/scroll-area"

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-64 w-full max-w-md border border-line-soft/25 bg-surface-panel-strong p-4">
      <div className="space-y-3 font-mono text-xs text-text-low">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="flex items-center justify-between">
            <span>
              [LOG_{i.toString().padStart(3, "0")}] packet stream handshake
              ok
            </span>
            <span className="text-brand-core">OK</span>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
