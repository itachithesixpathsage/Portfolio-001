export interface Article {
  id: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  tags: string[];
  category: string;
}

export const archive: Article[] = [
  {
    id: "art-01",
    title: "The Case for Distributed Aerospace R&D",
    summary: "Why independent research initiatives are essential for the next generation of propulsion systems.",
    date: "2024-05-12",
    readTime: "12 min",
    tags: ["Aerospace", "Systems Thinking", "Future"],
    category: "Research Paper"
  },
  {
    id: "art-02",
    title: "Cognitive Discipline: The 2 AM Protocol",
    summary: "Analyzing the psychological and physiological advantages of pre-dawn deep work environments.",
    date: "2024-03-28",
    readTime: "8 min",
    tags: ["Psychology", "Productivity", "Philosophy"],
    category: "Essay"
  },
  {
    id: "art-03",
    title: "Systems Theory and the Art of Full-Stack Engineering",
    summary: "Applying classical systems theory to modern distributed software architecture.",
    date: "2024-01-15",
    readTime: "15 min",
    tags: ["Software", "Systems Theory", "Engineering"],
    category: "Strategic Analysis"
  }
];
