import { motion } from "motion/react";

export function About() {
  return (
    <section id="about" className="py-32 border-t border-border">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4">
          <div className="sticky top-24">
            <span className="label-tech">CORE_DOCTRINE</span>
            <h2 className="text-4xl font-bold tracking-tight mb-6">OPERATIONAL<br />DOCTRINE</h2>
            <div className="space-y-4 font-mono text-[10px] uppercase tracking-widest opacity-40">
              <div className="flex justify-between border-b border-border pb-2">
                <span>Subject ID</span>
                <span>KAWANA-N_881</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span>Specialization</span>
                <span>SYSTEMS ARCHITECT</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span>R&D Focus</span>
                <span>AEROSPACE SYSTEMS</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-8 space-y-12">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="prose prose-invert max-w-none"
          >
            <p className="text-2xl font-light text-foreground/90 leading-relaxed mb-8">
              I exist at the intersection of disciplines. I am a self-taught builder who views 
              the world through the lens of systems analysis and technical rigor. 
            </p>
            
            <div className="space-y-8 text-muted-foreground leading-relaxed">
              <p>
                My work is driven by an obsession with mastery and a commitment to understanding 
                the architectural foundations of complex systems—from distributed software 
                environments to high-performance aerospace propulsion. 
              </p>
              
              <p>
                I prioritize independent learning as a strategic capability. My routine is built 
                around the 2 AM - 6 AM window, dedicated to intensive research and construction. 
                This discipline is not just about productivity; it is about building the intellectual 
                infrastructure required for long-horizon ambition.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                <div className="border border-border p-6 bg-black/40">
                  <span className="label-tech">Multidisciplinary Vision</span>
                  <p className="text-sm mt-3">Integrating philosophy, aerospace engineering, and cybersecurity to solve high-impact problems with precision.</p>
                </div>
                <div className="border border-border p-6 bg-black/40">
                  <span className="label-tech">Strategic Autonomy</span>
                  <p className="text-sm mt-3">Building independent frameworks and tools that empower individuals to bypass traditional institutional bottlenecks.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
