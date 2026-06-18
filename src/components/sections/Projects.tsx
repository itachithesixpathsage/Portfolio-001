import { motion } from "motion/react";
import { Project, projects } from "@/data/projects";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Terminal, Code2, Rocket, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="projects" className="py-32 border-t border-border">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="space-y-2">
          <span className="label-tech">OPERATIONAL_PROGRAMS</span>
          <h2 className="text-4xl font-bold tracking-tight text-foreground uppercase">Active<br />Initiatives</h2>
        </div>
        <div className="text-right font-mono text-[11px] space-y-1 opacity-70 uppercase tracking-[0.1em] leading-tight">
          <div>TOTAL_PROGRAMS: 0{projects.length}</div>
          <div>SECURITY_CLEARANCE: LEVEL_4</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project, index: number, key?: string }) {
  const Icon = project.category === "Aerospace Research" ? Rocket : 
               project.category === "Software Systems" ? Code2 :
               project.category === "Cybersecurity" ? ShieldCheck :
               project.category === "Experimental Concepts" ? Zap : Terminal;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="rounded-none border-border bg-black/80 hover:border-primary/50 transition-colors group h-full flex flex-col relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 border-l border-b border-border font-mono text-[10px] opacity-20 group-hover:opacity-50 transition-opacity">
          REF: {project.id.toUpperCase()}
        </div>
        <CardHeader className="pb-4">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 border border-border bg-white/5 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                <Icon size={18} className="text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="label-tech mb-0">{project.category}</span>
                {project.codename && (
                  <span className="text-[11px] font-mono text-primary uppercase font-bold tracking-tighter aerospace-ui-glow">PROJ: {project.codename}</span>
                )}
              </div>
            </div>
          </div>
          <CardTitle className="text-xl font-bold tracking-tight uppercase group-hover:text-primary transition-colors">
            {project.title}
          </CardTitle>
          <CardDescription className="text-muted-foreground/90 text-sm font-normal leading-relaxed">
            {project.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col gap-6">
          <div className="space-y-4">
            <div className="border-l-2 border-secondary pl-4 py-1 bg-white/[0.01]">
              <span className="label-tech">OBJECTIVE</span>
              <p className="text-xs italic text-muted-foreground leading-relaxed mt-1">
                "{project.objective}"
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map(tech => (
                <Badge key={tech} variant="outline" className="rounded-none border-border bg-secondary/50 text-[10px] uppercase font-mono py-0 tracking-tighter">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="mt-auto pt-4 flex justify-between items-center border-t border-border">
            <div className="flex gap-4">
              {project.links?.github && (
                <a href={project.links.github} className="text-muted-foreground hover:text-primary transition-colors p-1 border border-transparent hover:border-primary/20 bg-transparent">
                  <Github size={16} />
                </a>
              )}
              {project.links?.demo && (
                <a href={project.links.demo} className="text-muted-foreground hover:text-primary transition-colors p-1 border border-transparent hover:border-primary/20 bg-transparent">
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
            <div className="flex items-center gap-2">
               <div className={cn("size-1.5 rounded-full animate-pulse", 
                  project.status === 'operational' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 
                  project.status === 'development' ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.5)]' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]'
               )} />
               <span className="font-mono text-[10px] uppercase tracking-widest opacity-80">{project.status}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
