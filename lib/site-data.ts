import type { CaseStudyCategory } from "@/lib/work";

export interface ServiceItem {
  id: string;
  category: CaseStudyCategory;
  title: string;
  summary: string;
  timeline: string;
  deliverables: string[];
}

export interface CaseStudyPreview {
  slug: string;
  title: string;
  client: string;
  category: CaseStudyCategory;
  summary: string;
  highlight: string;
  stack: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const services: ServiceItem[] = [
  {
    id: "ui-ux-design",
    category: "UI/UX Design",
    title: "UI/UX Design",
    summary:
      "User research, wireframes, interactive prototypes, and design systems built for clarity across screens.",
    timeline: "1 to 3 weeks",
    deliverables: [
      "User flows, wireframes, and information architecture",
      "Responsive Figma screens for mobile, tablet, and desktop",
      "Reusable design tokens for light and dark themes",
      "Color contrast, typography, and interaction state specs",
    ],
  },
  {
    id: "frontend-development",
    category: "Frontend Development",
    title: "Frontend Development",
    summary:
      "Fast, accessible web interfaces, marketing websites, and interactive dashboards wired cleanly to APIs and content.",
    timeline: "2 to 5 weeks",
    deliverables: [
      "Responsive web pages tested from 375px phones upward",
      "Reusable component architecture and state management",
      "Keyboard navigation, ARIA labels, and Lighthouse audits",
      "CMS, MDX, and REST/GraphQL integration with edge states",
    ],
  },
  {
    id: "backend-development",
    category: "Backend Development",
    title: "Backend Development",
    summary:
      "Reliable APIs, relational databases, authentication, and background workflows engineered for scale and security.",
    timeline: "3 to 6 weeks",
    deliverables: [
      "REST and webhook API design with strict input validation",
      "Database schema design, indexing, and query optimization",
      "Role-based access control, OAuth, and session security",
      "Automated testing, logging, and cloud deployment pipelines",
    ],
  },
  {
    id: "mobile-development",
    category: "Mobile App Development",
    title: "Mobile App Development",
    summary:
      "Cross-platform iOS and Android apps with smooth offline support, push notifications, and native device polish.",
    timeline: "4 to 8 weeks",
    deliverables: [
      "Cross-platform iOS and Android builds from shared logic",
      "Offline caching, local storage, and background sync",
      "Push notifications, maps, camera, and deep linking",
      "App Store and Google Play release preparation & CI builds",
    ],
  },
  {
    id: "game-development",
    category: "Game Development",
    title: "Game Development",
    summary:
      "2D and 3D interactive games, gameplay systems, UI/HUD interfaces, and cross-platform builds for web, mobile, and desktop.",
    timeline: "4 to 10 weeks",
    deliverables: [
      "Core gameplay loops, physics, and state machines",
      "Responsive game HUD, menus, inventory, and settings UI",
      "Save systems, leaderboards, and multiplayer/backend hooks",
      "Frame-rate profiling and optimization across target devices",
    ],
  },
];

export const featuredWork: CaseStudyPreview[] = [
  {
    slug: "verve-health-portal",
    title: "Patient Onboarding & Portal UX",
    client: "Verve Health",
    category: "UI/UX Design",
    summary:
      "Redesigned a 19-field patient intake experience into a clear four-step mobile flow with accessible design tokens.",
    highlight: "User flows + Figma design system",
    stack: ["Figma", "UX Research", "Prototyping", "A11y Specs"],
  },
  {
    slug: "kestrel-analytics-dashboard",
    title: "Shipment Operations Console",
    client: "Kestrel Freight",
    category: "Frontend Development",
    summary:
      "Built a searchable dispatch dashboard with URL-synced filters and mobile card layouts replacing spreadsheets.",
    highlight: "URL search state + mobile card views",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "lantern-tactics-game",
    title: "2D Tactical Strategy Game & HUD",
    client: "Lantern Interactive",
    category: "Game Development",
    summary:
      "Engineered turn-based combat logic, responsive HUD screens, and cloud save sync for desktop and mobile play.",
    highlight: "Turn-based loop + scalable HUD",
    stack: ["Unity", "C#", "Shader Graph", "Cloud Saves"],
  },
];

export const faqs: FaqItem[] = [
  {
    id: "faq-services",
    question: "Can we hire you for a single discipline or a full build?",
    answer:
      "Both. Teams often bring us in just for UI/UX design or frontend work, while others partner with us end to end across backend APIs, mobile apps, or game development.",
  },
  {
    id: "faq-tech-stack",
    question: "What tools and stacks do you work with?",
    answer:
      "We match the stack to the product. Common tools include Figma for design, React/Next.js/TypeScript on web frontends, Node.js/Python/.NET and PostgreSQL on backends, React Native/Flutter/Capacitor for mobile, and Unity/Godot/WebGL for games.",
  },
  {
    id: "faq-accessibility",
    question: "How do you test quality before launch?",
    answer:
      "Web products undergo 375px mobile checks, keyboard navigation testing, and Lighthouse/axe audits. Backend, mobile, and game builds go through API validation, device profiling, and structured QA passes.",
  },
  {
    id: "faq-scope",
    question: "How are projects scoped and delivered?",
    answer:
      "Every engagement runs on fixed-fee milestones with clear deliverables and weekly preview builds so you can test progress directly on your own devices.",
  },
];

export const deliverySteps = [
  {
    step: "01",
    title: "Discovery & Planning",
    description:
      "Define user goals, technical constraints, target platforms, and milestone dates before starting.",
  },
  {
    step: "02",
    title: "Design & Architecture",
    description:
      "Produce UI/UX screens, data models, API contracts, or gameplay prototypes to validate early.",
  },
  {
    step: "03",
    title: "Engineering & Integration",
    description:
      "Build modular frontend, backend, mobile, or game systems with regular preview drops.",
  },
  {
    step: "04",
    title: "QA, Polish & Launch",
    description:
      "Verify performance, accessibility, and device compatibility before shipping to production.",
  },
];