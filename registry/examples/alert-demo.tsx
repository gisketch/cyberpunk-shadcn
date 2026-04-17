import { InfoIcon, ShieldAlertIcon, TriangleAlertIcon } from "lucide-react"

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function AlertDemo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <Alert>
        <InfoIcon />
        <AlertTitle>System Update Available</AlertTitle>
        <AlertDescription>
          Patch v2.04.1 ready for deployment. Non-critical telemetry updates included.
        </AlertDescription>
        <AlertAction>
          <Button variant="outline" size="sm">
            Dismiss
          </Button>
        </AlertAction>
      </Alert>

      <Alert variant="warning">
        <TriangleAlertIcon />
        <AlertTitle>Signal Degradation Detected</AlertTitle>
        <AlertDescription>
          Sector 4 comms array experiencing 14% packet loss. Rerouting recommended.
        </AlertDescription>
        <AlertAction>
          <Button variant="outline" size="sm">
            Resolve
          </Button>
        </AlertAction>
      </Alert>

      <Alert variant="destructive">
        <ShieldAlertIcon />
        <AlertTitle>Breach Detected · CRITICAL</AlertTitle>
        <AlertDescription>
          Unauthorized access attempt logged at Node Alpha-7. Firewall integrity compromised.
        </AlertDescription>
        <AlertAction>
          <Button variant="destructive" size="sm">
            Lockdown
          </Button>
        </AlertAction>
      </Alert>
    </div>
  )
}
