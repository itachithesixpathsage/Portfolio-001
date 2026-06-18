import { motion } from "motion/react";
import { timeline } from "@/data/timeline";
import { Badge } from "@/components/ui/badge";

export function Timeline() {
  return (
    <section id="timeline" className="py-32 border-t border-border">
      <span className="label-tech">MISSION_LOG</span>
      <h2 className="text-4xl font-bold tracking-tight text-foreground uppercase mb-16">Operational<br />Milestones</h2>

      <div className="relative">
        {/* Continuous track */}
        <div className="absolute left-[7px] top-0 bottom-0 w-[1px] bg-border dashed-divider border-l border-b-0" />

        <div className="space-y-16">
          {timeline.map((event, index) => (
            <motion.div
              key={event.date}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-12"
            >
              <div className="absolute left-0 top-1.5 flex items-center justify-center">
                <div className={`size-3.5 rounded-none border border-border flex items-center justify-center bg-black ${event.milestone ? 'border-primary/50' : 'border-border'}`}>
                   {event.milestone && <div className="size-1.5 bg-primary shadow-[0_0_8px_rgba(79,166,255,0.8)]" />}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs tracking-widest text-primary font-bold">[{event.date}]</span>
                  {event.milestone && (
                    <Badge variant="outline" className="rounded-none border-primary/30 bg-primary/5 text-[8px] uppercase font-mono tracking-tighter h-5 px-2">CRITICAL_EVENT</Badge>
                  )}
                </div>
                
                <h3 className="text-xl font-bold tracking-tight uppercase group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                
                <p className="text-muted-foreground/70 text-sm max-w-xl leading-relaxed font-light">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-20 border border-border p-10 bg-primary/[0.02] relative overflow-hidden group">
        <div className="absolute inset-0 bg-primary/[0.03] opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="label-tech">FUTURE_VECTOR</span>
            <h3 className="text-2xl font-bold tracking-tight uppercase aerospace-ui-glow">Advanced Aerospace R&D Facility</h3>
            <p className="text-sm opacity-50 mt-2 font-mono tracking-tight lowercase italic">Constructing the framework for high-altitude propulsion analysis.</p>
          </div>
          <div className="size-16 border border-primary/30 flex items-center justify-center animate-spin-slow bg-primary/5">
            <div className="size-5 border border-primary/60 rotate-45 flex items-center justify-center">
               <div className="size-1 bg-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
