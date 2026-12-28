export type ProjectVisualType =
  | "interior-website"
  | "layrix-lab"
  | "akanksha-mehendi"
  | "business-dashboard"
  | "ai-chatbot";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  statusLabel: string;
  isConcept: boolean;
  description: string;
  tags: string[];
  visualType: ProjectVisualType;
  imageAlt: string;
  ctaLabel: string;
  href: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "layrix-lab",
    index: "01",
    title: "Layrix Lab — E-commerce Platform",
    category: "E-commerce",
    statusLabel: "Client Build",
    isConcept: false,
    description:
      "A complete e-commerce platform designed to deliver a seamless online shopping experience, featuring intuitive product discovery, dynamic product management, streamlined cart and checkout flows, and structured order management with secure payment and delivery integrations.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Razorpay",
      "Delhivery",
      "REST APIs",
    ],
    visualType: "layrix-lab",
    imageAlt:
      "Layrix Lab e-commerce storefront and admin dashboard showing product discovery, order management, and store analytics",
    ctaLabel: "Visit Live Site",
    href: "https://layrixlab.com/",
  },
  {
    id: "akanksha-mehendi-artist",
    index: "02",
    title: "Akanksha Mehendi Artist",
    category: "Business Website",
    statusLabel: "Client Build",
    isConcept: false,
    description:
      "A dedicated business website for a professional mehendi artist, featuring elegant service showcases, online course information, product displays, and a streamlined enquiry experience with an admin dashboard to manage customer enquiries.",
    tags: [
      "Next.js",
      "Node.js",
      "Express.js",
      "Responsive UI",
      "Admin Dashboard",
      "Enquiry Management",
    ],
    visualType: "akanksha-mehendi",
    imageAlt:
      "Akanksha Mehendi Artist website hero and product showcase displaying courses, bridal mehendi products, and enquiry options",
    ctaLabel: "View Project",
    href: "https://akankshamehandiartist.com/",
  },
  {
    id: "interior-business-website",
    index: "03",
    title: "Interior Design Business Website",
    category: "Business Website",
    statusLabel: "Client Build",
    isConcept: false,
    description:
      "A modern digital presence for an interior design studio, crafted to showcase creative spaces, highlight interior design services, and communicate the brand's visual identity through an elegant interface and intuitive enquiry experience.",
    tags: [
      "Responsive UI",
      "Website Development",
      "Service Showcase",
      "Enquiry Management",
      "Modern UI/UX",
    ],
    visualType: "interior-website",
    imageAlt:
      "Colourfull Spaces Interiors business website hero and project gallery showcase",
    ctaLabel: "Visit Live Site",
    href: "https://www.colourfullspaces.in/",
  },
  {
    id: "ai-document-chatbot",
    index: "04",
    title: "AI Document Chatbot",
    category: "AI Solutions",
    statusLabel: "AI Solution Showcase",
    isConcept: false,
    description:
      "A document-based question-answering experience enabling teams to query internal manuals and files with grounded, contextual answers and verifiable source citations.",
    tags: ["AI Solutions", "Document Q&A", "Citations", "Knowledge Search"],
    visualType: "ai-chatbot",
    imageAlt:
      "AI Document Chatbot workspace showing knowledge base upload, indexed documents view, and RAG AI assistant chat",
    ctaLabel: "Visit Live Site",
    href: "https://rag-document-chatbot-frontend.vercel.app/",
  },
];
