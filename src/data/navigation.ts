export interface NavLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}

export interface SocialPlaceholder {
  label: string;
  href: string;
  handle: string;
  isPlaceholder: true;
}

export const HEADER_NAV_LINKS: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export const HEADER_CTA: NavLink = {
  label: "Start a project",
  href: "#contact",
};

export const FOOTER_NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Journal", href: "#journal" },
  { label: "Start a Project", href: "#contact" },
];

export const FOOTER_SERVICES_LINKS: NavLink[] = [
  { label: "Websites", href: "#services" },
  { label: "Custom Software", href: "#services" },
  { label: "E-commerce", href: "#services" },
  { label: "AI Solutions", href: "#services" },
];

export const SOCIAL_PLACEHOLDERS: SocialPlaceholder[] = [
  // {
  //   label: "GitHub",
  //   href: "#contact",
  //   handle: "Configurable link",
  //   isPlaceholder: true,
  // },
  // {
  //   label: "LinkedIn",
  //   href: "#contact",
  //   handle: "Configurable link",
  //   isPlaceholder: true,
  // },
  // {
  //   label: "X / Twitter",
  //   href: "#contact",
  //   handle: "Configurable link",
  //   isPlaceholder: true,
  // },
];
