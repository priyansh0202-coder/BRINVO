export type JournalVisualTone = "lavender" | "dark" | "indigo";

export interface JournalArticle {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  statusLabel: string;
  visualTone: JournalVisualTone;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "professional-business-website",
    index: "01",
    category: "Websites",
    title: "Why every growing business needs a professional website.",
    description:
      "How intentional typography, clear positioning, and structured enquiry journeys turn a company website from a static brochure into a reliable growth asset.",
    statusLabel: "Perspective — Coming Soon",
    visualTone: "dark",
    imageSrc: "/images/journal/journal-websites.jpg",
    imageAlt:
      "Laptop displaying a modern business website analytics and layout interface on a dark desk",
    href: "#contact",
  },
  {
    id: "ready-made-vs-custom-software",
    index: "02",
    category: "Custom Software",
    title: "Ready-made software vs custom software: what should you choose?",
    description:
      "A practical framework for deciding when off-the-shelf SaaS tools are enough—and when bespoke business software saves time, cost, and operational friction.",
    statusLabel: "Perspective — Coming Soon",
    visualTone: "indigo",
    imageSrc: "/images/journal/journal-software.jpg",
    imageAlt:
      "Ultrawide monitor showing clean application source code on a custom software studio desk",
    href: "#contact",
  },
  {
    id: "ai-everyday-workflows",
    index: "03",
    category: "AI Solutions",
    title: "How AI can simplify everyday business workflows.",
    description:
      "Moving past hype to practical applications: document search with citations, customer triage, and structured internal assistance that teams actually trust.",
    statusLabel: "Perspective — Coming Soon",
    visualTone: "lavender",
    imageSrc: "/images/journal/journal-ai.jpg",
    imageAlt:
      "Abstract 3D indigo and lavender neural network visualization representing AI business workflows",
    href: "#contact",
  },
];
