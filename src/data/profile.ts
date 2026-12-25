export interface ProfileLink {
  label: string;
  href: string;
  handle: string;
}

export const PROFILE = {
  name: "Vedant Baviskar",
  shortMark: "VB/22",
  bootId: "vedant.os",
  location: "Pune, India",
  availability: "Open to internships",
  headline: "Builder, founder, author.",
  bio: "Student at Symbiosis Skills and Professional University (SSPU), School of Mechatronics. Co-Founder and CEO of Vesa Studios, where I handle product and tech. Author of The Summer of Seventeen, and member of the developers team at GDG on Campus SSPU.",
  education: {
    institution: "Symbiosis Skills and Professional University (SSPU)",
    school: "School of Mechatronics",
    location: "Pune, India",
  },
  agency: {
    name: "Vesa Studios",
    role: "Co-Founder & CEO (Product & Tech)",
    url: "https://vesastudios.site",
    summary:
      "A branding and digital agency building brand identities, high-craft web products, WhatsApp automations, and AI integrations.",
    services: [
      "Brand Identity",
      "Web Development",
      "WhatsApp Automation",
      "AI Integration",
      "Social Media",
      "Print",
    ],
  },
  stats: [
    { value: "19+", label: "public repos" },
    { value: "11+", label: "certifications" },
    { value: "8+", label: "hackathons & challenges" },
    { value: "1", label: "agency co-founded" },
  ],
  roles: [
    "Mechatronics Student @ SSPU",
    "Co-Founder & CEO @ Vesa Studios",
    "Full-stack + AI Builder",
    "Author of The Summer of Seventeen",
  ],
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
