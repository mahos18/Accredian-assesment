import type {
  StatItem,
  DomainCard,
  CourseSegment,
  SkillEnhancement,
  ProcessStep,
  FAQItem,
  Testimonial,
} from "@/types";
import images from "@/constants/images";

export const STATS: StatItem[] = [
  { value: "10K+", label: "Professionals Trained" },
  { value: "200+", label: "Enterprise Sessions" },
  { value: "5K+", label: "Active Global Learners" },
];

export const DOMAIN_CARDS: DomainCard[] = [
  {
    id: "product-innovation",
    icon: "MapPin",
    title: "Product & Innovation",
    description: "Driving value through user-centric design.",
  },
  {
    id: "gen-ai",
    icon: "Bot",
    title: "Gen-AI Mastery",
    description: "Unlocking next-gen operational efficiency.",
  },
  {
    id: "leadership",
    icon: "Users",
    title: "Leadership Elevation",
    description: "Scaling managerial excellence across teams.",
  },
  {
    id: "tech-data",
    icon: "BarChart2",
    title: "Tech & Data Insights",
    description: "Turning data proficiency into business impact.",
  },
  {
    id: "operations",
    icon: "Settings",
    title: "Operations Excellence",
    description: "Streamlining workflows for team growth.",
  },
  {
    id: "digital-enterprise",
    icon: "Globe",
    title: "Digital Enterprise",
    description: "Full-stack digital business transformation.",
  },
  {
    id: "fintech",
    icon: "TrendingUp",
    title: "Fintech Innovation",
    description: "The future of finance technology, simplified.",
  },
  {
    id: "custom",
    icon: "Sparkles",
    title: "Custom Domain?",
    description: "We've got you.",
  },
];

export const COURSE_SEGMENTS: CourseSegment[] = [
  {
    id: "program-specific",
    category: "PROGRAM",
    title: "Program Specific",
    image: images.segments.program,
    alt: "Program specific training session",
  },
  {
    id: "industry-specific",
    category: "FOCUS AREA",
    title: "Industry Specific",
    image: images.segments.industry,
    alt: "Industry specific training module",
  },
  {
    id: "topic-specific",
    category: "TOPIC",
    title: "Topic Specific",
    image: images.segments.topic,
    alt: "Topic specific course",
  },
  {
    id: "level-specific",
    category: "PROFICIENCY",
    title: "Level Specific",
    image: images.segments.level,
    alt: "Level specific proficiency track",
  },
];

export const SKILL_ENHANCEMENTS: SkillEnhancement[] = [
  {
    id: "tech-professionals",
    icon: "Monitor",
    title: "Tech Professionals",
    description:
      "Upskill engineers and technical contributors on the latest industry standards.",
  },
  {
    id: "non-tech-teams",
    icon: "Briefcase",
    title: "Non-Tech Teams",
    description:
      "Equip ops, sales, and HR teams with modern digital fluency.",
  },
  {
    id: "emerging-talent",
    icon: "Rocket",
    title: "Emerging Talent",
    description:
      "Rapid onboarding processes and solid domain foundations.",
  },
  {
    id: "senior-leadership",
    icon: "Crown",
    title: "Senior Leadership",
    description:
      "Governance, ethics, and strategic oversight for executives.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "skill-gap",
    number: "1",
    icon: "Search",
    title: "Skill Gap Analysis",
    description:
      "Measure your current team capabilities against industry benchmarks.",
  },
  {
    id: "custom-roadmap",
    number: "2",
    icon: "Map",
    title: "Custom Roadmap",
    description:
      "Receive our feature architecture tailored to your specific tech stack and goals.",
  },
  {
    id: "flexible-execution",
    number: "3",
    icon: "CheckCircle",
    title: "Flexible Execution",
    description:
      "Scalable delivery via onsite, virtual, or hybrid models with measurable KPIs.",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "types",
    question: "What types of corporate training programs does Accredian offer?",
    answer:
      "Accredian offers a comprehensive suite of corporate training programs spanning AI & Machine Learning, Data Science, Product Management, Leadership, Fintech, and Digital Transformation. Programs can be customised by industry, role, proficiency level, and delivery mode.",
  },
  {
    id: "curriculum",
    question: "Can the curriculum be customised for our tech stack?",
    answer:
      "Absolutely. Every Accredian engagement starts with a deep-dive into your existing tooling, frameworks, and workflows. Our curriculum engineers tailor learning paths, project work, and assessments around your actual tech stack.",
  },
  {
    id: "duration",
    question: "What is the typical duration for an enterprise session?",
    answer:
      "Durations range from intensive 2-day bootcamps to multi-month cohort programs. A typical engagement for a mid-size team runs 6–12 weeks with a mix of live instructor sessions, async content, and applied projects.",
  },
  {
    id: "roi",
    question: "How do you measure ROI for these programs?",
    answer:
      "We use a combination of pre/post skill assessments, manager surveys, project output quality scores, and time-to-productivity metrics. Clients receive a quarterly impact report benchmarked against industry norms.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "adp",
    company: "ADP Global",
    logo: images.logos.adp,
    logoAlt: "ADP Global logo",
    tagline: "Fortune 500 Partner",
    quote:
      "Accredian's commitment to excellence is unmatched. Their programs turned our ideas into reality with unparalleled technical precision.",
    rating: 5,
  },
  {
    id: "bayer",
    company: "Bayer Group",
    logo: images.logos.bayer,
    logoAlt: "Bayer Group logo",
    tagline: "Global Life Sciences",
    quote:
      "The depth of expertise provided by Accredian is transformative. They consistently go the extra mile to ensure our needs are met with high-quality service.",
    rating: 5,
  },
];
