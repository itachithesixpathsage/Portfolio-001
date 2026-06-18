import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Send, ShieldAlert } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 border-t border-border">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <span className="label-tech">COMM_UPLINK</span>
          <h2 className="text-4xl font-bold tracking-tight text-foreground uppercase mb-6">Initiate<br />Communication</h2>
          <p className="text-muted-foreground/80 max-w-md leading-relaxed mb-12">
            Secure connection for research collaboration, technical inquiries, or strategic opportunities. 
            All communications are handled with discretion and intellectual rigor.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-xs font-mono tracking-widest group cursor-pointer hover:text-primary transition-colors border-b border-border/40 pb-4">
              <div className="p-2 border border-border bg-white/5 group-hover:border-primary/50 transition-colors">
                <Mail size={16} className="text-primary" />
              </div>
              nevesrage@gmail.com
            </div>
            <div className="flex items-center gap-4 text-xs font-mono tracking-widest group cursor-pointer hover:text-primary transition-colors border-b border-border/40 pb-4">
              <div className="p-2 border border-border bg-white/5 group-hover:border-primary/50 transition-colors">
                <Github size={16} className="text-primary" />
              </div>
              PORT: GH_REPOS
            </div>
            <div className="flex items-center gap-4 text-xs font-mono tracking-widest group cursor-pointer hover:text-primary transition-colors border-b border-border/40 pb-4">
              <div className="p-2 border border-border bg-white/5 group-hover:border-primary/50 transition-colors">
                <Linkedin size={16} className="text-primary" />
              </div>
              PORT: LD_DATA
            </div>
          </div>
        </div>

        <motion.div
           initial={{ opacity: 0, scale: 0.98 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="border border-border bg-black/80 p-10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 p-4 border-r border-border font-mono text-[9px] uppercase tracking-tighter opacity-20">
            ENCRYPTED_COMMS_V.4
          </div>
          
          <form className="space-y-6 pt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label-tech">IDENTIFIER</label>
                <input 
                  type="text" 
                  className="w-full bg-black/40 border border-border p-3 text-xs font-mono focus:outline-none focus:border-primary transition-colors rounded-none placeholder:opacity-30"
                  placeholder="EX: DR. HENRIKSON"
                />
              </div>
              <div className="space-y-2">
                <label className="label-tech">ENDPOINT</label>
                <input 
                  type="email" 
                  className="w-full bg-black/40 border border-border p-3 text-xs font-mono focus:outline-none focus:border-primary transition-colors rounded-none placeholder:opacity-30"
                  placeholder="EX: RESEARCH@MIT.EDU"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="label-tech">SUBJECT_HEADER</label>
              <input 
                type="text" 
                className="w-full bg-black/40 border border-border p-3 text-xs font-mono focus:outline-none focus:border-primary transition-colors rounded-none placeholder:opacity-30"
                placeholder="MISSION_BRIEFING..."
              />
            </div>
            <div className="space-y-2">
              <label className="label-tech">TRANSMISSION_BODY</label>
              <textarea 
                rows={5}
                className="w-full bg-black/40 border border-border p-3 text-xs font-mono focus:outline-none focus:border-primary transition-colors rounded-none placeholder:opacity-30 resize-none"
                placeholder="INITIATING REQUEST MESSAGE BLOCK..."
              />
            </div>
            
            <div className="flex flex-col gap-4">
              <Button className="w-full h-11 bg-primary text-black font-bold font-mono tracking-[0.2em] text-[10px] rounded-none border-none group active:scale-[0.98] transition-transform">
                ENCODE_AND_SEND <Send size={14} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
              <div className="flex items-center gap-2 text-[8px] font-mono opacity-30 text-center justify-center uppercase tracking-widest">
                <ShieldAlert size={10} className="text-primary" /> Data Integrity Verified // 256-bit AES
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
