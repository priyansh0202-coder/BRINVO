import type { IconName } from "@/components/icons";

export type ServiceId =
  | "websites"
  | "custom-software"
  | "ecommerce"
  | "ai-solutions";

export type DisciplineCardVariant = "dark" | "white" | "indigo" | "yellow";

export interface ServiceItemData {
  id: ServiceId;
  index: string;
  title: string;
  summary: string;
  description: string;
  disciplineSummary: string;
  disciplineVariant: DisciplineCardVariant;
  icon: IconName;
  highlights: string[];
  deliverableTags: string[];
}

export const SERVICES: ServiceItemData[] = [
  {
    id: "websites",
    index: "01",
    title: "Websites",
    summary: "Digital presence and conversion-focused experiences.",
    description:
      "Fast, responsive, editorial-grade websites crafted to communicate clearly, earn trust, and guide visitors toward meaningful enquiries.",
    disciplineSummary:
      "Digital presence and conversion-focused experiences.",
    disciplineVariant: "dark",
    icon: "globe",
    highlights: [
      "Clear visual hierarchy and responsive layouts across every viewport",
      "SEO-ready semantic markup and fast initial page delivery",
      "Structured enquiry flows built around real business goals",
    ],
    deliverableTags: ["Marketing Sites", "Company Portals", "Landing Systems"],
  },
  {
    id: "custom-software",
    index: "02",
    title: "Custom Software",
    summary: "Business systems, dashboards, and automation.",
    description:
      "Tailored web applications, internal tools, and operational dashboards designed around your workflows rather than forcing your team into rigid templates.",
    disciplineSummary: "Business systems, dashboards, and automation.",
    disciplineVariant: "white",
    icon: "layers",
    highlights: [
      "Role-aware operational dashboards and internal workflows",
      "Clean, maintainable TypeScript architecture built to evolve",
      "API, webhook, and Razorpay payment integrations tailored to your operations",
    ],
    deliverableTags: ["Web Apps", "Admin Dashboards", "Workflow Tools"],
  },
  {
    id: "ecommerce",
    index: "03",
    title: "E-commerce",
    summary: "Online stores and commerce workflows.",
    description:
      "Modern storefronts and commerce systems covering product discovery, streamlined checkout, structured order management, and secure payment integrations like Razorpay.",
    disciplineSummary: "Online stores and commerce workflows.",
    disciplineVariant: "indigo",
    icon: "shopping-bag",
    highlights: [
      "Intuitive product browsing, filtering, and variant selection",
      "Secure Razorpay & payment gateway integration (UPI, cards, and verified webhooks)",
      "Structured order management, shipping, and inventory integrations built cleanly",
    ],
    deliverableTags: ["Storefronts", "Razorpay Payments", "Order Flows"],
  },
  {
    id: "ai-solutions",
    index: "04",
    title: "AI Solutions",
    summary: "Intelligent applications and AI-powered experiences.",
    description:
      "Practical AI integrations—from document question-answering with citations to intelligent workflow assistants—designed for reliability and clarity.",
    disciplineSummary:
      "Intelligent applications and AI-powered experiences.",
    disciplineVariant: "yellow",
    icon: "sparkles",
    highlights: [
      "Document-grounded Q&A interfaces with transparent source citations",
      "Practical workflow automation and structured data extraction",
      "Human-in-the-loop controls and clear verification states",
    ],
    deliverableTags: ["Document Q&A", "AI Assistants", "Workflow Automation"],
  },
];
