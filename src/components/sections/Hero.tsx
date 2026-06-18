import { TacticalDisplay } from "@/components/ui/TacticalDisplay";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Cpu, History, Rocket } from "lucide-react";

export function Hero() {
  return (
    <section id="hero" className="min-h-[85vh] flex flex-col justify-center relative py-20">
      <TacticalDisplay />
      <div className="absolute top-0 right-0 w-1/3 aspect-square border border-primary/10 rounded-full flex items-center justify-center -translate-y-1/4 translate-x-1/4 pointer-events-none">

        <div className="w-[80%] aspect-square border border-primary/5 rounded-full animate-spin-slow" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="flex flex-col mb-4">
          <span className="label-tech">PRINCIPAL_ENGINEER</span>
          <div className="h-[1px] w-24 bg-primary/40 mt-1" />
        </div>
        
        <h1 className="text-8xl font-bold tracking-tighter mb-4 leading-[0.9]">
          NEVERSON <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/40 aerospace-ui-glow">KAWANA</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light leading-relaxed mb-10 italic opacity-80">
          “Building systems for the future of aerospace, intelligence, and human capability.”
        </p>

        <div className="flex flex-wrap gap-4">
          <Button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="h-10 px-6 rounded-none border border-primary/50 bg-primary/10 hover:bg-primary/20 text-primary transition-all group font-mono text-[10px] tracking-widest">
            INITIATE_MISSION
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button onClick={() => document.getElementById('archive')?.scrollIntoView({ behavior: 'smooth' })} variant="outline" className="h-10 px-6 rounded-none border-border hover:bg-white/5 uppercase font-mono text-[10px] tracking-widest">
            RESEARCH_ARCHIVE
          </Button>
        </div>
      </motion.div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-border pt-12">
        <div className="flex flex-col gap-2">
          <span className="label-tech">CURRENT_OBJECTIVE</span>
          <div className="font-mono text-xs uppercase tracking-tight">Aerospace Propulsion Optimization</div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="label-tech">OPERATING_MODE</span>
          <div className="font-mono text-xs uppercase tracking-tight">Deep Focus / Research Heavy</div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="label-tech">SYSTEM_HEALTH</span>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1 bg-border/40 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[88%] shadow-[0_0_8px_rgba(79,166,255,0.4)]" />
            </div>
            <span className="font-mono text-[10px] text-primary">88%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
