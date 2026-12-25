export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "AI & Cloud" | "Hackathons" | "Leadership & Other";
  credentialId?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "anthropic-mcp",
    title: "Advanced Model Context Protocol",
    issuer: "Anthropic",
    date: "Mar 2026",
    category: "AI & Cloud",
  },
  {
    id: "gcp-genai-apac",
    title: "Gen AI Academy APAC (Cohort 1 · ADK)",
    issuer: "Google Cloud",
    date: "Apr 2026",
    category: "AI & Cloud",
  },
  {
    id: "build-with-ai-pune",
    title: "Build with AI Bootcamp Pune",
    issuer: "Hack2skill",
    date: "Jun 2026",
    category: "Hackathons",
    credentialId: "2026H2S04BWAIPN-P00115",
  },
  {
    id: "promptwars-2",
    title: "PromptWars Virtual Challenge 2",
    issuer: "Hack2skill × Google for Developers",
    date: "2026",
    category: "Hackathons",
    credentialId: "2026H2S05PWVCHL2-A00239",
  },
  {
    id: "gcp-genai-studio",
    title: "Generative AI Studio",
    issuer: "Google Cloud Education",
    date: "Oct 2025",
    category: "AI & Cloud",
  },
  {
    id: "oneroadmap-ai-ds",
    title: "AI and Data Science",
    issuer: "OneRoadmap",
    date: "Sep 2025",
    category: "AI & Cloud",
  },
  {
    id: "oneroadmap-da",
    title: "Data Analyst",
    issuer: "OneRoadmap",
    date: "Sep 2025",
    category: "AI & Cloud",
  },
  {
    id: "learn-prompting-chatgpt",
    title: "ChatGPT for Everyone",
    issuer: "Learn Prompting",
    date: "Sep 2025",
    category: "AI & Cloud",
  },
  {
    id: "coursera-google-ads",
    title: "Google Ads Certifications",
    issuer: "Coursera",
    date: "Mar 2026",
    category: "Leadership & Other",
  },
  {
    id: "mun-287",
    title: "International Model UN 287.0",
    issuer: "Model UN",
    date: "Oct 2025",
    category: "Leadership & Other",
  },
  {
    id: "manupatra-law",
    title: "Careers in Law: Bar and Beyond",
    issuer: "Manupatra",
    date: "Aug 2024",
    category: "Leadership & Other",
  },
];

export const TECH_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "FastAPI",
  "Google ADK",
  "Gemini",
  "Vertex AI",
  "Cloud Run",
  "Supabase",
  "Firebase",
  "Prisma",
  "pgvector",
  "Three.js",
  "Tailwind CSS",
  "Framer Motion",
  "Model Context Protocol",
  "Random Forest / ML",
];

export const SKILL_CLUSTERS = [
  {
    cluster: "AI, Agents & ML",
    items: [
      "Google Agent Development Kit (ADK)",
      "Gemini & Vertex AI",
      "Model Context Protocol (MCP)",
      "Large Language Models (LLMs)",
      "Prompt Engineering",
      "pgvector & RAG",
      "Scikit-Learn / Random Forest",
    ],
  },
  {
    cluster: "Full-Stack & Cloud",
    items: [
      "Next.js 15/16",
      "React 19 & TypeScript",
      "FastAPI & Python",
      "Supabase & PostgreSQL (RLS)",
      "Firebase & Google Cloud Run",
      "Prisma ORM",
      "Three.js / WebGL",
    ],
  },
  {
    cluster: "Product, Design & Founder",
    items: [
      "Creative Direction",
      "Brand Identity & UI/UX",
      "Start-up Ventures",
      "WhatsApp Automation",
      "Self-Publishing & Storytelling",
      "MUN Diplomacy & Pitching",
    ],
  },
];
