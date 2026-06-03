export const siteConfig = {
  name: "Suraz Shrestha",
  title: "Full Stack Developer & Figma Designer",
  email: "hello@surazshrestha.dev",
  location: "Available Worldwide",
  social: {
    github: "https://github.com/surazshrestha",
    linkedin: "https://linkedin.com/in/surazshrestha",
    twitter: "https://twitter.com/surazshrestha",
    figma: "https://figma.com/@surazshrestha",
  },
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Design", href: "#design" },
  { label: "Journey", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const techStack = [
  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "GraphQL", category: "API" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Three.js", category: "3D" },
  { name: "Figma", category: "Design" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "Framer Motion", category: "Animation" },
];

export const projects = [
  {
    title: "Nexus Dev Platform",
    description:
      "Real-time collaborative coding environment with live previews, integrated CI/CD pipelines, and AI-assisted refactoring.",
    tags: ["Next.js", "WebSockets", "PostgreSQL", "Three.js"],
    year: "2025",
    link: "#",
  },
  {
    title: "Pulse Analytics",
    description:
      "High-performance dashboard processing 2M+ events/day with sub-100ms query times and cinematic data visualizations.",
    tags: ["React", "D3.js", "Redis", "GraphQL"],
    year: "2024",
    link: "#",
  },
  {
    title: "Arc Commerce",
    description:
      "Headless e-commerce platform with custom checkout flows, inventory sync, and conversion-optimized product pages.",
    tags: ["Next.js", "Stripe", "Sanity CMS"],
    year: "2024",
    link: "#",
  },
  {
    title: "Signal API Gateway",
    description:
      "Microservices gateway with rate limiting, OAuth2, request tracing, and auto-generated OpenAPI documentation.",
    tags: ["Node.js", "Docker", "Kubernetes"],
    year: "2023",
    link: "#",
  },
];

export const designWork = [
  {
    title: "DevTools UI System",
    description: "Complete design system for a developer productivity suite — 120+ components, dark/light modes.",
    tools: ["Figma", "Auto Layout", "Variables"],
    color: "#0066ff",
  },
  {
    title: "FinFlow Mobile",
    description: "Fintech mobile app with biometric auth flows, transaction history, and investment dashboards.",
    tools: ["Figma", "Prototyping", "Motion"],
    color: "#8b5cf6",
  },
  {
    title: "Neural Brand Identity",
    description: "AI startup brand system — logo, typography, marketing site, and pitch deck templates.",
    tools: ["Figma", "Brand Design"],
    color: "#00d4ff",
  },
];

export const experience = [
  {
    role: "Senior Full Stack Developer",
    company: "TechVenture Labs",
    period: "2023 — Present",
    description:
      "Leading frontend architecture for enterprise SaaS products. Built real-time collaboration features serving 50K+ daily users.",
  },
  {
    role: "Full Stack Developer & UI Designer",
    company: "Creative Digital Agency",
    period: "2021 — 2023",
    description:
      "Shipped 15+ client projects from Figma mockups to production. Reduced average delivery time by 40% through reusable component libraries.",
  },
  {
    role: "Frontend Developer",
    company: "Startup Incubator",
    period: "2019 — 2021",
    description:
      "Built MVPs for early-stage startups. Specialized in React ecosystems and performance optimization.",
  },
];

export const services = [
  {
    title: "Full Stack Development",
    description:
      "End-to-end web applications — from database schema to pixel-perfect UI. Scalable, tested, production-ready.",
    icon: "code",
  },
  {
    title: "UI/UX Design",
    description:
      "User-centered interfaces in Figma. Design systems, prototypes, and developer-ready handoff documentation.",
    icon: "design",
  },
  {
    title: "3D & Interactive Experiences",
    description:
      "Immersive WebGL experiences, scroll-driven animations, and cinematic landing pages that convert.",
    icon: "cube",
  },
  {
    title: "Technical Consulting",
    description:
      "Architecture reviews, performance audits, and team mentorship for modern JavaScript stacks.",
    icon: "consult",
  },
];
