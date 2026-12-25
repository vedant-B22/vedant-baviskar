export interface CommunityNode {
  id: string;
  title: string;
  role: string;
  period: string;
  status?: string;
  summary: string;
  tags: string[];
}

export const COMMUNITY_NODES: CommunityNode[] = [
  {
    id: "gdg-sspu",
    title: "GDG on Campus SSPU",
    role: "Developers Team Member",
    period: "Dec 2026 – Present",
    status: "Active",
    summary:
      "Contributing to developer workshops, Generative AI for Web Developers sessions, and full-stack campus engineering builds at Symbiosis Skills and Professional University.",
    tags: ["GenAI for Web", "Full-Stack", "Campus Tech"],
  },
  {
    id: "gcp-apac",
    title: "Google Cloud Gen AI Academy APAC",
    role: "Track 1 Fellow · Agent Development Kit",
    period: "Jan 2026 – Apr 2026",
    status: "Alumni",
    summary:
      "Built and deployed multi-step AI agents using Gemini, Google's Agent Development Kit (ADK), Vertex AI, and Cloud Run across the APAC cohort.",
    tags: ["Google ADK", "Vertex AI", "Cloud Run"],
  },
  {
    id: "sspu-mechatronics",
    title: "SSPU School of Mechatronics",
    role: "B.Tech Freshman · Hardware & Systems",
    period: "Jul 2026 – Sep 2030",
    status: "Freshman Year",
    summary:
      "Bridging mechanical engineering, embedded automation, and machine learning while leading hackathon squads like Team Yantra & Prompt Squad.",
    tags: ["Mechatronics", "Automation", "Robotics"],
  },
  {
    id: "vesa-collective",
    title: "Vesa Studios Collective",
    role: "Co-Founder & Product/Tech Lead",
    period: "Mar 2026 – Present",
    status: "Building",
    summary:
      "Collaborating with designers and engineers to ship high-craft brand identities, 3D web experiences, and AI automation systems for global clients.",
    tags: ["Brand", "3D Web", "AI Systems"],
  },
];
