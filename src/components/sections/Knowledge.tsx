import { motion } from "motion/react";
import { capabilities } from "@/data/capabilities";

export function Knowledge() {
  return (
    <section id="caps" className="py-32 border-t border-border">
      <span className="label-tech">CAPABILITIES_MATRIX</span>
      <h2 className="text-4xl font-bold tracking-tight text-foreground uppercase mb-16">Intelligence &<br />Competencies</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
        {capabilities.map((domain, index) => (
          <motion.div
            key={domain.name}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="size-1.5 bg-primary shadow-[0_0_8px_rgba(79,166,255,0.6)]" />
              <h3 className="font-mono text-[11px] font-bold tracking-[0.1em] uppercase text-primary/90">{domain.name}</h3>
            </div>
            
            <ul className="space-y-3">
              {domain.skills.map(skill => (
                <li key={skill} className="group flex items-center justify-between border-b border-border/40 pb-2">
                  <span className="text-sm font-medium tracking-tight text-muted-foreground/90 group-hover:text-foreground transition-colors">
                    {skill}
                  </span>
                  <div className="size-1 bg-border group-hover:bg-primary transition-colors" />
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 p-8 border border-border bg-white/[0.01] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 font-mono text-[100px] opacity-[0.03] font-black select-none pointer-events-none uppercase leading-none">
          MASTERY
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="label-tech">Protocol: Learning Loop</div>
          <p className="text-sm text-muted-foreground/90 leading-relaxed italic border-l-2 border-primary/20 pl-6 py-2">
            "Knowledge is not a static repository but a dynamic system requiring continuous stress-testing. 
            I prioritize the recursive loop of Theory → Construction → Deconstruction → Optimization."
          </p>
        </div>
      </div>
    </section>
  );
}
