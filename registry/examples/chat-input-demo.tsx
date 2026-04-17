"use client"

import * as React from "react"

import { ChatInput } from "@/components/ui/chat-input"

export default function ChatInputDemo() {
  const [log, setLog] = React.useState<string[]>([])

  return (
    <div className="flex w-full flex-col gap-4">
      {log.length > 0 ? (
        <div className="flex flex-col gap-1 border border-line-soft/20 bg-surface-sunken p-3 font-mono text-xs text-text-low">
          {log.map((entry, i) => (
            <div key={i}>
              <span className="text-brand-core">&gt; </span>
              {entry}
            </div>
          ))}
        </div>
      ) : null}

      <ChatInput
        onSubmit={(value) => setLog((prev) => [...prev, value])}
      />
    </div>
  )
}
