export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "anthropic-mcp",
    title: "Advanced Model Context Protocol",
    issuer: "Anthropic",
    date: "Mar 2026",
  },
  {
    id: "gcp-genai-apac",
    title: "Gen AI Academy APAC (Cohort 1)",
    issuer: "Google Cloud",
    date: "Apr 2026",
  },
  {
    id: "build-with-ai-pune",
    title: "Build with AI Bootcamp Pune",
    issuer: "Hack2skill",
    date: "Jun 2026",
  },
  {
    id: "promptwars-2",
    title: "PromptWars Virtual Challenge 2",
    issuer: "Hack2skill",
    date: "2026",
  },
  {
    id: "gcp-genai-studio",
    title: "Generative AI Studio",
    issuer: "Google Cloud Education",
    date: "Oct 2025",
  },
  {
    id: "oneroadmap-ai-ds",
    title: "AI and Data Science",
    issuer: "OneRoadmap",
    date: "Sep 2025",
  },
  {
    id: "oneroadmap-da",
    title: "Data Analyst",
    issuer: "OneRoadmap",
    date: "Sep 2025",
  },
  {
    id: "learn-prompting-chatgpt",
    title: "ChatGPT for Everyone",
    issuer: "Learn Prompting",
    date: "Sep 2025",
  },
  {
    id: "coursera-google-ads",
    title: "Google Ads Certifications",
    issuer: "Coursera",
    date: "Mar 2026",
  },
  {
    id: "mun-287",
    title: "International Model UN 287.0",
    issuer: "Model UN",
    date: "Oct 2025",
  },
  {
    id: "manupatra-law",
    title: "Careers in Law: Bar and Beyond",
    issuer: "Manupatra",
    date: "Aug 2024",
  },
];

export const TECH_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "FastAPI",
  "Supabase",
  "Firebase",
  "Gemini",
  "Tailwind CSS",
  "Three.js",
  "Prisma",
  "Vertex AI",
];
