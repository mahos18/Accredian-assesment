import type { NavItem } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Programs", href: "#programs" },
  { label: "Resources", href: "#resources" },
  { label: "Entreprise", href: "#entreprise" },
  { label: "About Us", href: "#about" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Why Accredian", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Contact Us", href: "#" },
      { label: "Webinars", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "admissions@accredian.com", href: "mailto:admissions@accredian.com" },
      { label: "#4 Floor, 16 Brunton Rd...", href: "#" },
    ],
  },
];
