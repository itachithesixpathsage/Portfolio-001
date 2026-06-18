export interface CapabilityDomain {
  name: string;
  skills: string[];
}

export const capabilities: CapabilityDomain[] = [
  {
    name: "ENGINEERING",
    skills: ["Full-stack development", "REST & GraphQL APIs", "PostgreSQL / NoSQL", "Linux (RHEL/Ubuntu)", "System architecture"]
  },
  {
    name: "AEROSPACE & RESEARCH",
    skills: ["Propulsion concepts", "Systems analysis", "Technical writing", "Experimental design", "Aerodynamics simulation"]
  },
  {
    name: "DESIGN",
    skills: ["UI/UX Systems", "Interface architecture", "Technical illustration", "Visual branding", "Motion design"]
  },
  {
    name: "CYBERSECURITY",
    skills: ["OSINT Methodology", "Networking & Protocol Analysis", "Web security / Pentesting", "Identity Access Management", "Linux Hardening"]
  },
  {
    name: "COGNITIVE SYSTEMS",
    skills: ["Systems Thinking", "Analytical Reasoning", "Strategic Planning", "Accelerated Learning Protocols", "Mental Models"]
  }
];
