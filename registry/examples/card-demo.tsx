import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardStatus,
  CardTitle,
  CardWindowBar,
  CardWindowTab,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Cpu, Radar, ShieldCheck } from "lucide-react"

export default function CardDemo() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <Card className="min-h-72">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Radar className="size-4 text-brand" />
            <CardDescription className="cp-tactical-label text-[10px]">
              Asset_TRK_99
            </CardDescription>
          </div>
          <CardTitle>Subject Alpha Movement Detected</CardTitle>
          <CardDescription>
            Surveillance array captured lateral movement across sector 4G.
            Thermal imaging confirms an organic signature consistent with prior
            profiles.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid flex-1 gap-4 text-sm text-text-low">
          <div className="grid grid-cols-2 gap-4 border-t border-line-soft/20 pt-4">
            <div>
              <div className="cp-tactical-label text-[10px] text-text-low">
                Confidence
              </div>
              <div className="font-heading text-sm font-bold text-brand">
                94.2%
              </div>
            </div>
            <div>
              <div className="cp-tactical-label text-[10px] text-text-low">
                Last_Seen
              </div>
              <div className="font-heading text-sm font-bold text-text-high">
                T-04:12:00
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-between">
          <CardDescription className="cp-tactical-label text-[10px]">
            Mod-ID: CRD-004
          </CardDescription>
          <Button size="sm">Review</Button>
        </CardFooter>
      </Card>

      <Card variant="window" className="min-h-72">
        <CardWindowBar>
          <CardWindowTab>Active_Protocol</CardWindowTab>
          <Cpu className="size-4 text-brand" />
        </CardWindowBar>
        <CardContent className="space-y-4 py-5 font-[var(--font-ui-heading)] text-xs text-brand-muted">
          <div className="border-l-2 border-brand pl-3 py-1">
            <div className="cp-tactical-label mb-1 text-[10px] text-text-low">
              Function_Call
            </div>
            <div className="font-bold text-brand">trace_external_ip()</div>
          </div>
          <div className="space-y-2">
            <div className="cp-tactical-label border-b border-line-soft/30 pb-1 text-[10px] text-text-low">
              Parameters
            </div>
            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-text-low">target_ip:</span>
                <span>203.0.113.42</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-low">depth:</span>
                <span>deep_scan</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-low">db_crossref:</span>
                <span className="text-brand">true</span>
              </div>
            </div>
          </div>
          <div className="relative border border-line-soft/20 bg-surface-panel-strong p-3">
            <div className="absolute -top-2 left-2 bg-surface px-1 text-[8px] text-text-low">
              STATUS
            </div>
            <div className="mt-1 flex items-center gap-2 text-brand">
              <div className="relative h-1 w-full overflow-hidden bg-surface-panel">
                <div className="absolute inset-y-0 left-0 w-2/3 bg-brand" />
              </div>
              <span className="text-[11px]">66%</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-between">
          <CardStatus className="text-text-low">
            <ShieldCheck className="size-3.5 text-brand" />
            Agent_Protocol
          </CardStatus>
          <Button variant="ghost" size="sm">
            Inspect
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
