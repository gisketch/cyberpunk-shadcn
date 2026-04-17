"use client"

import {
  ChatBubble,
  ChatBubbleContent,
  ChatBubbleMeta,
} from "@/components/ui/chat-bubble"

export default function ChatBubbleDemo() {
  return (
    <div className="flex w-full flex-col gap-6 bg-surface-sunken bg-tactical-grid p-6">
      <ChatBubble role="assistant">
        <ChatBubbleMeta>SYS_AGENT_01 // 14:02:00</ChatBubbleMeta>
        <ChatBubbleContent>
          Initiating perimeter sweep. Gathering intel on requested coordinates.
        </ChatBubbleContent>
      </ChatBubble>

      <ChatBubble role="user">
        <ChatBubbleMeta>USER_CMD // 14:03:15</ChatBubbleMeta>
        <ChatBubbleContent>
          Focus scan on sector 7G. Filter out low-level noise.
        </ChatBubbleContent>
      </ChatBubble>

      <ChatBubble role="assistant">
        <ChatBubbleMeta>SYS_AGENT_01 // 14:03:45</ChatBubbleMeta>
        <ChatBubbleContent>
          Acknowledged. Narrowing aperture to sector 7G. Noise floor set at
          -72dB. Standby for telemetry.
        </ChatBubbleContent>
      </ChatBubble>
    </div>
  )
}
