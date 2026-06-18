import { motion, AnimatePresence } from "motion/react";
import { ReactNode, useState, useEffect } from "react";
import { 
  Terminal, 
  Shield, 
  Cpu, 
  Archive, 
  Rocket, 
  History, 
  Mail, 
  Clock, 
  Navigation,
  ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { id: "hero", label: "COMMAND", icon: Rocket },
  { id: "about", label: "DOCTRINE", icon: Shield },
  { id: "projects", label: "INITIATIVES", icon: Cpu },
  { id: "archive", label: "ARCHIVE", icon: Archive },
  { id: "caps", label: "CAPABILITIES", icon: Terminal },
  { id: "timeline", label: "MISSION LOG", icon: History },
  { id: "contact", label: "CONTACT", icon: Mail },
];

export function Layout({ children }: LayoutProps) {
  const [time, setTime] = useState(new Date());
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background flex text-foreground overflow-hidden">
      {/* Background Grid & Scanline */}
      <div className="fixed inset-0 grid-background pointer-events-none z-0" />
      <div className="fixed inset-0 scanline pointer-events-none z-50 opacity-20" />

      {/* Sidebar Navigation */}
      <nav className="fixed left-0 top-0 bottom-0 w-20 border-r border-border bg-black flex flex-col items-center py-8 z-40">
        <div className="mb-12">
          <div className="size-10 border border-primary/40 flex items-center justify-center rotate-45 bg-primary/5">
            <div className="-rotate-45 font-mono text-xs font-bold text-primary">NK</div>
          </div>
        </div>
        
        <div className="flex-1 flex flex-col gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={cn(
                "group relative flex flex-col items-center gap-1 transition-all",
                activeSection === item.id ? "text-primary" : "text-foreground hover:text-primary"
              )}
            >
              <item.icon size={20} strokeWidth={activeSection === item.id ? 2 : 1.5} />
              <span className="text-[11px] font-mono tracking-normal opacity-0 group-hover:opacity-100 absolute left-14 bg-black/95 border border-primary/30 px-3 py-1.5 whitespace-nowrap pointer-events-none transition-all group-hover:translate-x-1 z-50 text-primary shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                {item.label}
              </span>
              {activeSection === item.id && (
                <motion.div 
                  layoutId="active-indicator"
                  className="absolute -right-[41px] w-[2px] h-6 bg-primary shadow-[0_0_15px_rgba(79,166,255,0.6)]"
                />
              )}
            </button>
          ))}
        </div>

        <div className="mt-auto flex flex-col items-center gap-4">
          <div className="flex flex-col gap-2 mb-4">
            <div className="size-1.5 bg-green-500/80 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
            <div className="size-1.5 bg-blue-500/80 rounded-full animate-pulse [animation-delay:200ms] shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
            <div className="size-1.5 bg-primary/80 rounded-full animate-pulse [animation-delay:400ms] shadow-[0_0_8px_rgba(79,166,255,0.5)]" />
          </div>
          <div className="text-[10px] font-mono rotate-90 whitespace-nowrap mb-8 opacity-80 tracking-widest">
            V.2.0.4-PROD
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 ml-20 relative z-10 overflow-y-auto scroll-smooth h-screen bg-background">
        {/* Header Ribbon */}
        <header className="sticky top-0 h-16 border-b border-border bg-black flex items-center justify-between px-8 z-30">
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <span className="label-tech text-primary/90">SYSTEM_ID</span>
              <span className="font-mono text-sm font-bold tracking-tight text-foreground aerospace-ui-glow">NK-01 // COMMAND_CENTER</span>
            </div>
            <div className="h-6 w-[1px] bg-border" />
            <div className="flex flex-col">
              <span className="label-tech text-primary/90">COORDINATES</span>
              <span className="font-mono text-xs opacity-100 tracking-tight text-foreground">22.56S 17.06E // WINDHOEK_NAM</span>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end">
              <span className="label-tech text-right text-primary/90 uppercase">LOCAL_TIME</span>
              <div className="flex items-center gap-2 font-mono text-xl tracking-widest tabular-nums font-bold leading-none text-foreground aerospace-ui-glow">
                {time.toLocaleTimeString('en-US', { hour12: false })}
              </div>
            </div>
            <div className="h-6 w-[1px] bg-border" />
            <div className="flex items-center gap-3">
              <div className="size-2 bg-primary rounded-full shadow-[0_0_10px_rgba(79,166,255,0.8)]" />
              <span className="font-mono text-[11px] tracking-widest text-primary font-bold">SYS_ACTIVE</span>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-10 pt-12 pb-24">
          {children}
        </div>
        
        {/* Footer Ribbon */}
        <footer className="border-t border-border bg-black py-6 px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 opacity-60 text-[11px] font-mono tracking-[0.15em] uppercase">
            <div>BUILD_VERSION: 2.0.4-BETA // SCALE: 1:1 // OBJ: LONG_HORIZON_INNOVATION</div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors flex items-center gap-1.5">GH_REPOS <ExternalLink size={10} /></a>
              <a href="#" className="hover:text-primary transition-colors flex items-center gap-1.5">LD_DATA <ExternalLink size={10} /></a>
            </div>
          </div>
        </footer>
      </main>

      {/* Decorative Overlays */}
      <div className="fixed top-0 right-0 w-64 h-64 border-r border-t border-white/5 pointer-events-none -mr-32 -mt-32 rounded-full border-dashed animate-spin-slow opacity-20" />
      <div className="fixed bottom-0 left-20 w-96 h-96 border-l border-b border-white/5 pointer-events-none -ml-48 -mb-48 rounded-full border-dashed animate-counter-spin-slow opacity-20" />
    </div>
  );
}
