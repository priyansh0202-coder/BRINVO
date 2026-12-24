export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  focusTag: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    description: "Understand the business, goals, users, and challenges.",
    focusTag: "Clarity & Alignment",
  },
  {
    index: "02",
    title: "Build",
    description: "Plan the solution and develop a strong foundation.",
    focusTag: "Architecture & Craft",
  },
  {
    index: "03",
    title: "Innovate",
    description:
      "Improve the experience through thoughtful technology and creative problem-solving.",
    focusTag: "Smart Execution",
  },
  {
    index: "04",
    title: "Evolve",
    description:
      "Launch, refine, and support the solution as the business grows.",
    focusTag: "Long-term Partnership",
  },
];
