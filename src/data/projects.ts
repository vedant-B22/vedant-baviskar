export type ProjectCategory = "Hackathons" | "AI" | "SaaS" | "Web & Clients";

export interface ProjectItem {
  id: string;
  title: string;
  eyebrow: string;
  categories: ProjectCategory[];
  problem: string;
  built: string;
  stack: string[];
  score?: string;
  status?: "In progress";
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "airally",
    title: "AirAlly",
    eyebrow: "URBAN AIR QUALITY · AI",
    categories: ["AI", "Hackathons"],
    problem:
      "Urban residents lack actionable, localized guidance when air quality fluctuates across neighbourhoods.",
    built:
      "Built an urban air quality assistant powered by Next.js and Gemini with real-time contextual advice.",
    stack: ["Next.js", "Gemini", "TypeScript"],
    score: "96.81/100",
    featured: true,
    liveUrl: "https://air-ally-rho.vercel.app",
  },
  {
    id: "carbonsense",
    title: "CarbonSense",
    eyebrow: "CLIMATE AI · CLOUD RUN",
    categories: ["AI", "Hackathons"],
    problem:
      "Teams and individuals struggle to translate raw emissions inputs into clear, verifiable reduction steps.",
    built:
      "Engineered a carbon intelligence application using Next.js, Vertex AI, and Google Cloud Run.",
    stack: ["Next.js", "Vertex AI", "Cloud Run"],
    score: "95.26/100",
    featured: true,
    githubUrl: "https://github.com/vedant-B22/Carbonsense",
  },
  {
    id: "stadiumsense-ai",
    title: "StadiumSense AI",
    eyebrow: "LIVE VENUE INTELLIGENCE",
    categories: ["AI"],
    problem:
      "Large stadium operations need fast, AI-assisted situational awareness across crowd and venue signals.",
    built:
      "Built a TypeScript + React web platform backed by Gemini and Firebase for live stadium intelligence.",
    stack: ["React", "TypeScript", "Gemini", "Firebase"],
    score: "93.6/100",
    featured: true,
    liveUrl: "https://stadiumsense-ai-vedant.web.app",
    githubUrl: "https://github.com/vedant-B22/stadiumsense-ai",
  },
  {
    id: "poseidon",
    title: "POSEIDON",
    eyebrow: "SIH 2026 · TEAM YANTRA",
    categories: ["Hackathons"],
    problem:
      "Blue carbon restoration in Indian mangroves needs tamper-evident measurement, reporting, and verification.",
    built:
      "Co-built a blockchain-audited MRV engine and Blue Carbon Registry for Indian mangroves for Smart India Hackathon 2026.",
    stack: ["Blockchain MRV", "Web Platform"],
    featured: true,
    liveUrl: "https://carbon-registry-ousa.onrender.com/",
  },
  {
    id: "arogya-ai",
    title: "Arogya AI (TriageMed)",
    eyebrow: "SSPU × TRÄGER · PROMPT SQUAD",
    categories: ["Hackathons", "AI"],
    problem:
      "Early symptom screening across rural and campus clinics needs fast, structured triage guidance.",
    built:
      "Built a symptom triage advisor with team Prompt Squad covering 45+ diseases and 120+ symptoms using a Random Forest model.",
    stack: ["Python", "Random Forest", "ML"],
    featured: true,
    githubUrl: "https://github.com/thepromptsquadsspu/aarogya-ai",
  },
  {
    id: "productiq",
    title: "ProductIQ (UniIQ)",
    eyebrow: "UNIHACK 2026",
    categories: ["Hackathons", "AI"],
    problem:
      "Product teams waste hours synthesizing scattered user feedback and feature signals.",
    built:
      "Co-built an AI product intelligence platform on Gemini and pgvector with Next.js 15 and FastAPI.",
    stack: ["Next.js 15", "FastAPI", "Gemini", "pgvector"],
    featured: true,
    githubUrl: "https://github.com/vedant-B22/Vesa-Comset",
  },
  {
    id: "scamshield-ai",
    title: "ScamShield AI",
    eyebrow: "PROMPTWARS · AI SAFETY",
    categories: ["Hackathons", "AI"],
    problem:
      "Digital fraud, phishing links, and social engineering messages target everyday users faster than manual verification.",
    built:
      "Built an AI-powered scam detection & threat analysis companion for PromptWars, analyzing suspicious messages and URLs in real time.",
    stack: ["Next.js", "Gemini", "TypeScript"],
    featured: true,
    githubUrl: "https://github.com/vedant-B22/scamshield-ai-promptwars",
  },
  {
    id: "jashn",
    title: "Jashn",
    eyebrow: "EVENT & CELEBRATION PLATFORM",
    categories: ["SaaS", "Web & Clients"],
    problem:
      "Organizing cultural and community events often fragments RSVPs, schedules, and guest experiences.",
    built:
      "Crafted a modern event & celebration platform with rich visual storytelling and seamless coordination flows.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    featured: true,
    githubUrl: "https://github.com/vedant-B22/jashn",
  },
  {
    id: "speaky-spooky",
    title: "Speaky-Spooky",
    eyebrow: "FULL-STACK PLATFORM",
    categories: ["SaaS"],
    problem:
      "Debate and MUN competitions rely on fragile spreadsheets for pairings, scoring, and admin workflows.",
    built:
      "Built a full-stack debate and MUN competition management platform with authentication and organizer admin tools.",
    stack: ["Next.js", "TypeScript", "Auth"],
    featured: true,
    githubUrl: "https://github.com/vedant-B22/Speaky-spooky",
  },
  {
    id: "vesa-os",
    title: "VESA OS",
    eyebrow: "MULTI-TENANT SAAS",
    categories: ["SaaS", "AI"],
    problem:
      "Agencies juggle disconnected tools for client portals, deliverables, and internal execution.",
    built:
      "Building a client and project operating system with RLS policies, dashboards, and an AI agent called Vector.",
    stack: ["Next.js", "Prisma", "Vector AI Agent", "RLS"],
    status: "In progress",
    featured: true,
    githubUrl: "https://github.com/vedant-B22/Vesa-OS",
  },
  {
    id: "justice-ai",
    title: "Justice AI",
    eyebrow: "GENAI · LEGAL ACCESS",
    categories: ["Hackathons", "AI"],
    problem: "Legal documents are dense and inaccessible for everyday citizens.",
    built: "Python GenAI project for simplifying and navigating legal documents.",
    stack: ["Python", "GenAI"],
    githubUrl: "https://github.com/vedant-B22/Justice-ai",
  },
  {
    id: "virtual-tarot",
    title: "Virtual Tarot",
    eyebrow: "LIVE SESSIONS",
    categories: ["SaaS", "Web & Clients"],
    problem: "Live reading sessions needed an interactive digital spread and booking flow.",
    built: "Live tarot reading app with booking, card shuffle, and a 3-card life, love, career spread.",
    stack: ["Web App", "Interactive UI"],
    githubUrl: "https://github.com/vedant-B22/virtual-tarot",
  },
  {
    id: "election-assist-bot",
    title: "Election Assist Bot",
    eyebrow: "CIVIC TECH",
    categories: ["AI"],
    problem: "Voters need quick answers to civic process questions.",
    built: "Election assistant bot, with a v2 rebuild.",
    stack: ["Bot", "Civic Tech"],
    githubUrl: "https://github.com/vedant-B22/Election-Assist-Bot",
  },
  {
    id: "vesa-leads",
    title: "Vesa Leads",
    eyebrow: "AGENCY TOOLING",
    categories: ["AI"],
    problem: "Manual outbound prospecting slows down agency sprints.",
    built: "Python lead-generation tooling built for Vesa Studios.",
    stack: ["Python", "Automation"],
    githubUrl: "https://github.com/vedant-B22/Vesa-Leads",
  },
  {
    id: "study-buddy-bro",
    title: "Study Buddy Bro",
    eyebrow: "PYTHON",
    categories: ["AI"],
    problem: "Students need structured study assistance.",
    built: "Study assistant built in Python.",
    stack: ["Python"],
    githubUrl: "https://github.com/vedant-B22/study-buddy-bro",
  },
  {
    id: "caffeine-addict",
    title: "Caffeine Addict",
    eyebrow: "CLIENT · 3D",
    categories: ["Web & Clients"],
    problem: "Coffee brand needed an atmospheric web presence.",
    built: "Cinematic coffee brand site.",
    stack: ["Web", "3D"],
    githubUrl: "https://github.com/vedant-B22/Caffeine-addict",
  },
  {
    id: "verre-watches",
    title: "Verre Watches",
    eyebrow: "CLIENT",
    categories: ["Web & Clients"],
    problem: "Luxury watch brand needed a refined storefront.",
    built: "Luxury watch storefront experience.",
    stack: ["Web", "E-commerce"],
    githubUrl: "https://github.com/vedant-B22/verre-watches",
  },
  {
    id: "cenere-pizza",
    title: "Cenere Pizza",
    eyebrow: "CLIENT",
    categories: ["Web & Clients"],
    problem: "Restaurant brand needed a distinctive digital menu and site.",
    built: "Restaurant brand website.",
    stack: ["Web", "Brand"],
    githubUrl: "https://github.com/vedant-B22/cenere-pizza",
  },
  {
    id: "property-page",
    title: "Property Page",
    eyebrow: "CLIENT",
    categories: ["Web & Clients"],
    problem: "Real estate showcase needed scroll-driven storytelling.",
    built: "Luxury property site with scroll animations.",
    stack: ["Web", "Scroll Motion"],
    githubUrl: "https://github.com/vedant-B22/property-page",
  },
  {
    id: "ssk-engineering",
    title: "SSK Engineering",
    eyebrow: "CLIENT",
    categories: ["Web & Clients"],
    problem: "Industrial engineering firm needed a modern site and EMS.",
    built: "Industrial company website and EMS.",
    stack: ["Web", "EMS"],
    githubUrl: "https://github.com/vedant-B22/ssk-engineering-ems",
  },
  {
    id: "workaholic",
    title: "Workaholic",
    eyebrow: "DEMO",
    categories: ["SaaS", "Web & Clients"],
    problem: "HR workflow concepts needed an interactive prototype.",
    built: "HR demo dashboard.",
    stack: ["Dashboard", "UI"],
    githubUrl: "https://github.com/vedant-B22/workaholic",
  },
  {
    id: "vesa-transit",
    title: "Vesa Transit",
    eyebrow: "JAVASCRIPT",
    categories: ["Web & Clients"],
    problem: "Transit exploration from the Vesa lab.",
    built: "Transit project from the Vesa lab.",
    stack: ["JavaScript"],
    githubUrl: "https://github.com/vedant-B22/vesa-transit",
  },
];
