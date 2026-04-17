import { ChatTypography } from "@/components/ui/chat-typography"

const sample = `# Diagnostic Complete: Omega Cluster

Analysis of **Sector 4** reveals several *critical anomalies*. Immediate intervention may be required.

## 1. Threat Vector Analysis

Intrusion attempts logged over the past 24 hours indicate a coordinated pattern.

### 1.1 Detected Signatures

- Unauthorized probing on port \`443\` and \`22\`.
- Spike in packet loss across edge nodes.
- Unusual activity linked to IP \`192.168.1.104\`.

## 2. Response Protocol Sequence

1. Isolate affected subnets.
2. Execute \`DEEP_SCAN\` on primary nodes.
3. Re-route essential traffic via Delta-Proxy.

> Warning: Failure to initiate lockdown within T-minus 10 minutes could compromise core registry access.

## 3. Tactical Data Dump

| Node ID   | Status       | Load | Risk Level |
| --------- | ------------ | ---- | ---------- |
| Alpha-7   | Compromised  | 98%  | CRITICAL   |
| Bravo-2   | Nominal      | 45%  | LOW        |
| Charlie-9 | Degraded     | 82%  | HIGH       |

---

Review the raw trace output below for Alpha-7:

\`\`\`bash
[15:41:02] WARN: Connect failure: Connection refused (111)
[15:41:05] ERR : FATAL EXCEPTION IN MODULE Core.Routing
[15:41:06] INFO: Attempting auto-recovery... FAILED.
\`\`\`
`

export default function ChatTypographyDemo() {
  return (
    <div className="w-full max-w-3xl">
      <ChatTypography>{sample}</ChatTypography>
    </div>
  )
}
