export interface Project {
  id: string;
  codename?: string;
  title: string;
  description: string;
  objective: string;
  technologies: string[];
  status: "operational" | "development" | "classified" | "archived";
  category: "Software Systems" | "Aerospace Research" | "Experimental Concepts" | "Strategic Analysis" | "Design Engineering" | "Cybersecurity";
  links?: {
    github?: string;
    demo?: string;
    paper?: string;
  };
  imageUrl?: string;
}

export const projects: Project[] = [
  {
    id: "icarus-01",
    codename: "ICARUS",
    title: "Propulsion System Analysis Framework",
    description: "A computational framework for simulating small-scale solid rocket motor performance and thermal dynamics.",
    objective: "To optimize nozzle geometry for high-altitude atmospheric research vehicles.",
    technologies: ["Python", "C++", "MATLAB", "Fluid Dynamics"],
    status: "development",
    category: "Aerospace Research",
  },
  {
    id: "bellatrix-02",
    codename: "BELLATRIX",
    title: "Neural Strategic Interface",
    description: "Custom OS-like dashboard for managing multi-source intelligence and project lifecycles.",
    objective: "Consolidate personal knowledge management and strategic planning into a unified command interface.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "operational",
    category: "Software Systems",
    links: {
      github: "https://github.com/neverson",
    }
  },
  {
    id: "perseus-03",
    codename: "PERSEUS",
    title: "Deep Focus Cognitive Architecture",
    description: "An adaptive task management system based on circadian rhythms and high-intensity deep work blocks.",
    objective: "Increase cognitive output during the 2 AM - 6 AM 'Prime Intellectual Window'.",
    technologies: ["React Native", "PostgreSQL", "Node.js"],
    status: "operational",
    category: "Experimental Concepts",
  },
  {
    id: "cyber-04",
    title: "Namibian Grid Hardening Study",
    description: "OSINT research on critical infrastructure vulnerabilities in developing energy sectors.",
    objective: "Identify and document cybersecurity risks in regional energy distribution systems.",
    technologies: ["Nmap", "Wireshark", "OSINT Frameworks"],
    status: "classified",
    category: "Strategic Analysis",
  }
];
