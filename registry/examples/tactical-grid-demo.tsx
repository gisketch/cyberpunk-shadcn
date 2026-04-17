import { TacticalGrid } from "@/components/ui/tactical-grid"

export default function TacticalGridDemo() {
  return (
    <div className="relative h-64 w-full overflow-hidden bg-surface-sunken border border-line-soft/20">
      <TacticalGrid strong />
      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-2">
        <p className="font-heading text-[10px] text-text-low uppercase tracking-widest">
          TACTICAL_CANVAS
        </p>
        <h4 className="font-heading text-2xl font-bold uppercase text-brand-core tracking-tighter">
          Sector 7G Overlay
        </h4>
        <p className="font-body text-xs text-text-low">
          24 x 24 radar grid rendered via shared <code className="text-brand-core">bg-tactical-grid</code> utility.
        </p>
      </div>
    </div>
  )
}
