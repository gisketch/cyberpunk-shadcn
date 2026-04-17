"use client"

import {
  CheckCircle2Icon,
  CircuitBoardIcon,
  TriangleAlertIcon,
  ZapIcon,
} from "lucide-react"

import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTag,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

type VariantConfig = {
  variant: "default" | "destructive" | "success" | "warning"
  label: string
  triggerVariant: "default" | "outline" | "destructive"
  icon: React.ReactNode
  title: string
  tag: string
  body: string
  confirmLabel: string
  confirmVariant: "default" | "destructive" | "outline"
}

const variants: VariantConfig[] = [
  {
    variant: "default",
    label: "Normal",
    triggerVariant: "outline",
    icon: <CircuitBoardIcon className="mt-0.5 size-7 text-brand-core shrink-0" />,
    title: "System Notice",
    tag: "INFORMATIONAL_PROMPT",
    body: "Routine handshake complete. Review the telemetry snapshot before continuing to the next sector.",
    confirmLabel: "Acknowledge",
    confirmVariant: "default",
  },
  {
    variant: "destructive",
    label: "Destructive",
    triggerVariant: "destructive",
    icon: <TriangleAlertIcon className="mt-0.5 size-7 text-signal-alert shrink-0" />,
    title: "System Authorization Required",
    tag: "RESTRICTED_ACCESS_ZONE",
    body: "Initiating this sequence will override current sector protocols and expose sensitive telemetry data to external nodes. Verify clearance level before proceeding.",
    confirmLabel: "Confirm",
    confirmVariant: "destructive",
  },
  {
    variant: "success",
    label: "Success",
    triggerVariant: "outline",
    icon: <CheckCircle2Icon className="mt-0.5 size-7 text-brand-core shrink-0" />,
    title: "Uplink Established",
    tag: "HANDSHAKE_COMPLETE",
    body: "Channel secured with node 77A-9. All downstream packets are now encrypted under session key delta-7.",
    confirmLabel: "Continue",
    confirmVariant: "default",
  },
  {
    variant: "warning",
    label: "Warning",
    triggerVariant: "outline",
    icon: <ZapIcon className="mt-0.5 size-7 text-signal-alert shrink-0" />,
    title: "Power Fluctuation Detected",
    tag: "UNSTABLE_GRID_STATE",
    body: "Primary bus voltage is drifting beyond tolerance. Stabilize the coolant loop before re-enabling the reactor.",
    confirmLabel: "Stabilize",
    confirmVariant: "outline",
  },
]

export default function DialogDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((cfg) => (
        <Dialog key={cfg.variant}>
          <DialogTrigger
            render={
              <Button variant={cfg.triggerVariant}>{cfg.label}</Button>
            }
          />
          <DialogContent variant={cfg.variant}>
            <DialogHeader>
              {cfg.icon}
              <div className="flex flex-col">
                <DialogTitle>{cfg.title}</DialogTitle>
                <DialogTag>{cfg.tag}</DialogTag>
              </div>
            </DialogHeader>
            <DialogBody>
              <DialogDescription>{cfg.body}</DialogDescription>
            </DialogBody>
            <DialogFooter>
              <Button variant="outline">Abort</Button>
              <Button variant={cfg.confirmVariant}>{cfg.confirmLabel}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  )
}


