export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface DomainCard {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface CourseSegment {
  id: string;
  category: string;
  title: string;
  image: string;
  alt: string;
}

export interface SkillEnhancement {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  company: string;
  logo: string;
  logoAlt: string;
  tagline: string;
  quote: string;
  rating: number;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface Lead {
  id: string;
  fullName: string;
  companyName: string;
  workEmail: string;
  phoneNumber: string;
  organizationSize: string;
  message: string;
  createdAt: string;
}

export interface LeadFormData {
  fullName: string;
  companyName: string;
  workEmail: string;
  phoneNumber: string;
  organizationSize: string;
  message: string;
}
