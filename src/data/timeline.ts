export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  milestone: boolean;
}

export const timeline: TimelineEvent[] = [
  {
    date: "2019-06",
    title: "Inception of the Multidisciplinary Journey",
    description: "Initial commitment to self-taught engineering and aerospace research.",
    milestone: false
  },
  {
    date: "2020-08",
    title: "Software Engineering Core Mastery",
    description: "Completed deep dive into full-stack architecture and JavaScript internals.",
    milestone: true
  },
  {
    date: "2022-03",
    title: "Aerospace Systems Research Initiation",
    description: "Primary focus shifted towards propulsion systems and fluid dynamics.",
    milestone: false
  },
  {
    date: "2023-11",
    title: "Project Bellatrix v1.0",
    description: "Launch of the first integrated strategic planning interface.",
    milestone: true
  },
  {
    date: "2024-Present",
    title: "Long-Horizon Construction",
    description: "Expanding into cybersecurity and advanced aerospace R&D initiatives.",
    milestone: false
  }
];
