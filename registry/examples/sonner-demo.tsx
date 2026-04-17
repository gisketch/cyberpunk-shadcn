"use client"

import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export default function SonnerDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        onClick={() =>
          toast.success("Decryption Complete", {
            description: "Payload secured to local archive.",
          })
        }
      >
        Transmit_Success
      </Button>
      <Button
        variant="destructive"
        onClick={() =>
          toast.error("Breach Detected", {
            description:
              "Unauthorized access attempt in Sector 7G. Immediate lockdown recommended.",
          })
        }
      >
        Trigger_Alert
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.info("Syncing Telemetry", {
            description: "Streaming from orbital node SAT-ORBITAL-X9.",
          })
        }
      >
        Sync_Info
      </Button>
      <Button
        variant="ghost"
        onClick={() =>
          toast.loading("Processing Handshake", {
            description: "Awaiting encryption nonce.",
          })
        }
      >
        Loading_State
      </Button>
    </div>
  )
}

