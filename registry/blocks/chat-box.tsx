"use client"

import * as React from "react"
import { RadarIcon } from "lucide-react"

import {
  Card,
  CardContent,
  CardFooter,
  CardWindowBar,
  CardWindowTab,
} from "@/components/ui/card"
import {
  ChatBubble,
  ChatBubbleContent,
  ChatBubbleMeta,
} from "@/components/ui/chat-bubble"
import { ChatInput } from "@/components/ui/chat-input"
import { ChatTypography } from "@/components/ui/chat-typography"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ToolCallCard } from "@/components/ui/tool-call-card"
import { cn } from "@/lib/utils"

type ChatMessage =
  | {
      id: string
      role: "user"
      meta: string
      content: string
    }
  | {
      id: string
      role: "assistant"
      meta: string
      variant?: "markdown" | "text"
      content: string
    }
  | {
      id: string
      role: "assistant"
      meta: string
      variant: "tool-call"
      toolName: string
      content: React.ReactNode
    }

const SEED: ChatMessage[] = [
  {
    id: "1",
    role: "user",
    meta: "USER_CMD // 15:42:10",
    content:
      "Provide a detailed security diagnostic of the Omega Cluster. Utilize all formatting capabilities for readability.",
  },
  {
    id: "2",
    role: "assistant",
    meta: "SYS_AGENT_01 // 15:42:45",
    variant: "markdown",
    content: `# Diagnostic Complete: Omega Cluster

Analysis of **Sector 4** reveals several *critical anomalies*. Immediate intervention may be required.

## 1. Threat Vector Analysis

Intrusion attempts logged over past 24 hours indicate a coordinated pattern.

### 1.1 Detected Signatures

- Unauthorized probing on port \`443\` and \`22\`.
- Spike in packet loss across edge nodes.
- Unusual activity linked to IP \`192.168.1.104\`.

## 2. Response Protocol Sequence

1. Isolate affected subnets.
2. Execute \`DEEP_SCAN\` on primary nodes.
3. Re-route essential traffic via Delta-Proxy.

> Warning: Failure to initiate lockdown within T-minus 10 minutes could compromise core registry access.

| Node ID   | Status       | Load | Risk Level |
| --------- | ------------ | ---- | ---------- |
| Alpha-7   | Compromised  | 98%  | CRITICAL   |
| Bravo-2   | Nominal      | 45%  | LOW        |
| Charlie-9 | Degraded     | 82%  | HIGH       |
`,
  },
  {
    id: "3",
    role: "user",
    meta: "USER_CMD // 15:45:00",
    content: "Run DEEP_SCAN on node Alpha-7.",
  },
  {
    id: "4",
    role: "assistant",
    meta: "SYS_AGENT_01 // 15:45:02",
    variant: "tool-call",
    toolName: "SHERLOCK_SCAN_V2",
    content: (
      <>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="border border-line-soft/20 bg-surface-sunken p-2">
            <span className="mb-1 block font-heading text-[10px] uppercase tracking-widest text-text-low">
              Target Node
            </span>
            <span className="font-mono text-text-high">Alpha-7</span>
          </div>
          <div className="border border-line-soft/20 bg-surface-sunken p-2">
            <span className="mb-1 block font-heading text-[10px] uppercase tracking-widest text-text-low">
              Operation
            </span>
            <span className="font-mono text-brand-core">Deep_Heuristic_Scan</span>
          </div>
        </div>
        <ul className="space-y-1 font-mono text-xs text-text-low">
          <li className="flex items-center justify-between">
            <span>[MODULE_A] Packet Analysis...</span>
            <span className="text-brand-core">DONE</span>
          </li>
          <li className="flex items-center justify-between">
            <span>[MODULE_B] Memory Dump Inspection...</span>
            <span className="text-brand-core">DONE</span>
          </li>
          <li className="flex items-center justify-between border-l border-brand-core bg-surface-panel-strong px-1 py-0.5">
            <span>[MODULE_C] Rootkit Detection...</span>
            <span className="animate-pulse text-text-low">ACTIVE</span>
          </li>
        </ul>
        <div className="border border-line-soft/30 bg-surface-sunken p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-heading text-xs uppercase tracking-widest text-brand-core">
              ANALYZING HEURISTICS...
            </span>
            <span className="font-mono text-xs text-text-low">64%</span>
          </div>
          <div className="relative h-[2px] w-full overflow-hidden bg-line-soft/30">
            <div className="absolute inset-y-0 left-0 w-[30%] bg-brand-core shadow-[0_0_10px_var(--brand-core)]" />
          </div>
        </div>
      </>
    ),
  },
]

function ChatBox({
  className,
  title = "Main_Comms_Array",
  messages: initial = SEED,
}: {
  className?: string
  title?: string
  messages?: ChatMessage[]
}) {
  const [messages, setMessages] = React.useState<ChatMessage[]>(initial)

  const handleSend = (value: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "user",
        meta: `USER_CMD // ${new Date().toLocaleTimeString("en-GB")}`,
        content: value,
      },
    ])
  }

  return (
    <Card
      variant="window"
      data-slot="chat-box"
      className={cn("h-[720px] w-full overflow-hidden", className)}
    >
      <CardWindowBar>
        <CardWindowTab className="flex items-center gap-2">
          <span className="size-1.5 bg-brand-core shadow-[0_0_8px_var(--brand-core)]" />
          <span>{title}</span>
          <span className="ml-2 border border-brand-core/40 bg-brand-core/10 px-2 py-0.5 font-heading text-[10px] uppercase tracking-widest text-brand-core">
            STATUS: NOMINAL
          </span>
        </CardWindowTab>
        <div className="hidden items-center gap-4 font-heading text-[10px] uppercase tracking-widest text-text-low md:flex">
          <span>UPTIME: 99.9%</span>
          <span>LATENCY: 12MS</span>
        </div>
      </CardWindowBar>

      <CardContent className="relative flex flex-1 flex-col overflow-hidden !p-0">
        <div className="pointer-events-none absolute inset-0 bg-tactical-grid" />
        <ScrollArea className="relative flex-1">
          <div className="flex flex-col gap-6 p-6">
            {messages.map((msg) => {
              if (msg.role === "user") {
                return (
                  <ChatBubble key={msg.id} role="user">
                    <ChatBubbleMeta>{msg.meta}</ChatBubbleMeta>
                    <ChatBubbleContent>{msg.content}</ChatBubbleContent>
                  </ChatBubble>
                )
              }

              if (msg.variant === "tool-call") {
                return (
                  <ChatBubble key={msg.id} role="assistant">
                    <ChatBubbleMeta>{msg.meta}</ChatBubbleMeta>
                    <ToolCallCard
                      title={msg.toolName}
                      status="live"
                      icon={<RadarIcon className="size-4 text-brand-core" />}
                    >
                      {msg.content}
                    </ToolCallCard>
                  </ChatBubble>
                )
              }

              return (
                <ChatBubble key={msg.id} role="assistant" className="max-w-4xl">
                  <ChatBubbleMeta>{msg.meta}</ChatBubbleMeta>
                  <ChatBubbleContent className="w-full">
                    {msg.variant === "markdown" ? (
                      <ChatTypography>{msg.content}</ChatTypography>
                    ) : (
                      msg.content
                    )}
                  </ChatBubbleContent>
                </ChatBubble>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>

      <CardFooter className="!p-0">
        <ChatInput className="w-full" onSubmit={handleSend} />
      </CardFooter>
    </Card>
  )
}

export { ChatBox }
export default ChatBox
