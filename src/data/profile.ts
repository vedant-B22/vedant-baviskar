export interface ProfileLink {
  label: string;
  href: string;
  handle: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  location: string;
  summary: string;
  skills: string[];
  highlight?: string;
}

export const PROFILE = {
  name: "Vedant Baviskar",
  shortMark: "VB/22",
  bootId: "vedant.os",
  location: "Pune, India",
  availability: "Open to internships & ambitious builds",
  headline: "Co-Founder @ Vesa Studios | Student Entrepreneur & AI Builder",
  bio: "Freshman in B.Tech Mechatronics at Symbiosis Skills and Professional University (SSPU). Co-Founder & CEO of Vesa Studios, Developer at GDG on Campus SSPU, Google Cloud Gen AI Academy APAC fellow, and author of The Summer of Seventeen. Started my first venture (Sharara Fashion) at 16 — now building at the intersection of AI, product, design, and hardware.",
  education: {
    institution: "Symbiosis Skills & Professional University (SSPU)",
    school: "School of Mechatronics · B.Tech (2026–2030)",
    location: "Pune, India",
  },
  agency: {
    name: "Vesa Studios",
    role: "Co-Founder & CEO (Product & Tech)",
    url: "https://vesastudios.site",
    summary:
      "A digital product & creative studio building brand identities, high-craft web products, WhatsApp automations, and production AI integrations.",
    services: [
      "Brand Identity",
      "Web Development",
      "WhatsApp Automation",
      "AI Integration",
      "UI/UX & 3D Web",
      "Strategy & Print",
    ],
  },
  stats: [
    { value: "500+", label: "connections · 989 followers" },
    { value: "20+", label: "shipped projects" },
    { value: "11+", label: "verified certifications" },
    { value: "54", label: "LinkedIn skills" },
  ],
  roles: [
    "Co-Founder & CEO @ Vesa Studios",
    "Developer @ GDG on Campus SSPU",
    "B.Tech Mechatronics @ SSPU (2026–2030)",
    "Google Cloud Gen AI Academy APAC Fellow",
    "Author of The Summer of Seventeen",
  ],
  experience: [
    {
      id: "gdgoc-sspu",
      role: "Developer",
      org: "GDGoC SSPU (Google Developer Group on Campus)",
      period: "Dec 2026 – Present",
      location: "Pune, India",
      summary:
        "Contributing to campus engineering initiatives, Generative AI for Web Developers sessions, and full-stack community builds.",
      skills: ["Generative AI for Web Developers", "Full-Stack Development"],
      highlight: "Official Joining Letter · Developers Team",
    },
    {
      id: "vesa-studios",
      role: "Co-Founder & Creative Director",
      org: "VESA STUDIOS",
      period: "Mar 2026 – Present",
      location: "Global · vesastudios.site",
      summary:
        "Leading product architecture, brand identity, high-craft web design, and AI automation systems for ambitious clients.",
      skills: ["Start-up Ventures", "Creative Direction", "AI Integration"],
      highlight: "vesastudios.site",
    },
    {
      id: "gcp-adk",
      role: "AI Development using ADK (Track 1)",
      org: "Google Cloud Gen AI Academy APAC",
      period: "Jan 2026 – Apr 2026",
      location: "APAC · Hybrid",
      summary:
        "Built and deployed production AI agents using Gemini, Google's Agent Development Kit (ADK), Vertex AI, and Cloud Run.",
      skills: ["Google ADK", "LLMs", "Vertex AI", "Cloud Run"],
      highlight: "Cohort 1 Graduate",
    },
    {
      id: "summer-of-seventeen",
      role: "Book Author",
      org: "The Summer of Seventeen · Self-employed",
      period: "Apr 2021 – Present",
      location: "Amazon KDP Global",
      summary:
        "Wrote and self-published my debut coming-of-age novel (released Sep 22, 2026) in e-book and paperback globally.",
      skills: ["Self-publishing", "Creative Writing", "Storytelling"],
      highlight: "Published Sep 22, 2026",
    },
    {
      id: "sharara-fashion",
      role: "Founder (Age 16)",
      org: "Sharara Fashion · Luxury E-Commerce",
      period: "Nov 2024 – May 2025",
      location: "India",
      summary:
        "First entrepreneurial venture at 16 — built a luxury clothing e-commerce brand, mastering vendor networking, leadership, market research, and capital discipline.",
      skills: ["Leadership", "E-Commerce", "Market Research"],
      highlight: "First Startup at 16",
    },
  ] satisfies ExperienceItem[],
  email: "vedantbaviskar0@gmail.com",
  links: [
    {
      label: "GitHub",
      href: "https://github.com/vedant-B22",
      handle: "github.com/vedant-B22",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/vedant-baviskar/",
      handle: "linkedin.com/in/vedant-baviskar",
    },
    {
      label: "Vesa Studios",
      href: "https://vesastudios.site",
      handle: "vesastudios.site",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/this.is_vedant_12/",
      handle: "@this.is_vedant_12",
    },
    {
      label: "Email",
      href: "mailto:vedantbaviskar0@gmail.com",
      handle: "vedantbaviskar0@gmail.com",
    },
  ] satisfies ProfileLink[],
};
