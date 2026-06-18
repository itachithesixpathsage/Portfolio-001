import { motion } from "motion/react";
import { archive } from "@/data/archive";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, BookOpen, Clock, Calendar } from "lucide-react";

export function Archive() {
  return (
    <section id="archive" className="py-32 border-t border-border">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="space-y-2">
          <span className="label-tech">RESEARCH_ARCHIVE</span>
          <h2 className="text-4xl font-bold tracking-tight text-foreground uppercase">Knowledge<br />Repository</h2>
        </div>
        
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30 text-primary" size={14} />
          <input 
            type="text" 
            placeholder="FILTER_RECORDS..."
            className="w-full bg-transparent border-b border-border pb-2 pl-9 text-[10px] font-mono tracking-widest focus:outline-none focus:border-primary transition-colors placeholder:opacity-50"
          />
        </div>
      </div>

      <div className="border border-border bg-black/80">
        {archive.map((article, index) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="group flex flex-col md:flex-row items-start md:items-center p-8 gap-8 hover:bg-primary/[0.03] transition-colors cursor-pointer border-b border-border last:border-0 relative">
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary scale-y-0 group-hover:scale-y-100 transition-transform origin-top shadow-[0_0_10px_rgba(79,166,255,0.6)]" />
              
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-4 text-[10px] font-mono tracking-widest uppercase">
                   <div className="flex items-center gap-1.5 opacity-60"><Calendar size={12} className="text-primary/60" /> {article.date}</div>
                   <div className="h-3 w-[1px] bg-border" />
                   <div className="flex items-center gap-1.5 opacity-60"><Clock size={12} className="text-primary/60" /> {article.readTime}</div>
                   <Badge variant="outline" className="rounded-none border-border bg-secondary/50 text-[9px] uppercase px-2 py-0 h-5 leading-none">{article.category}</Badge>
                </div>
                
                <h3 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors aerospace-ui-glow">
                  {article.title}
                </h3>
                
                <p className="text-muted-foreground/90 max-w-2xl text-sm leading-relaxed dashed-divider pb-4">
                  {article.summary}
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  {article.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono text-primary/70 group-hover:text-primary transition-colors uppercase tracking-tight">
                      [{tag}]
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity uppercase text-primary font-bold">
                ENCODE_READ <BookOpen size={14} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
