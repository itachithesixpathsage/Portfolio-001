import { motion } from "motion/react";

export function TacticalDisplay() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
      {/* Reticle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-primary/20 rounded-full flex items-center justify-center">
        <div className="w-1/2 h-[1px] bg-primary/40 absolute" />
        <div className="h-1/2 w-[1px] bg-primary/40 absolute" />
      </div>
      
      {/* Corner Brackets */}
      <div className="absolute top-12 left-12 w-8 h-8 border-l-2 border-t-2 border-primary/40" />
      <div className="absolute top-12 right-12 w-8 h-8 border-r-2 border-t-2 border-primary/40" />
      <div className="absolute bottom-12 left-12 w-8 h-8 border-l-2 border-b-2 border-primary/40" />
      <div className="absolute bottom-12 right-12 w-8 h-8 border-r-2 border-b-2 border-primary/40" />

      {/* Floating Metadata */}
      <div className="absolute top-24 left-24 font-mono text-[8px] tracking-widest uppercase space-y-1">
        <div>SYS_CHECK: 100%</div>
        <div>UPLINK_STABLE</div>
        <div>LAT_REF: {Math.random().toFixed(4)}</div>
      </div>

      <div className="absolute bottom-24 right-24 font-mono text-[8px] tracking-widest uppercase space-y-1 text-right">
        <div>AERO_DYN: OPTIMAL</div>
        <div>PROC_LOAD: 12.4%</div>
        <div>VIB_INDEX: 0.002</div>
      </div>
    </div>
  );
}
