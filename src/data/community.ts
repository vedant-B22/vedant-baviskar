export interface CommunityNode {
  id: string;
  title: string;
  role: string;
  status?: "Upcoming";
  summary: string;
}

export const COMMUNITY_NODES: CommunityNode[] = [
  {
    id: "gdg-sspu",
    title: "GDG on Campus SSPU",
    role: "Developers Team Member",
    summary:
      "Contributing to developer workshops, campus tech builds, and peer engineering sessions at Symbiosis Skills and Professional University.",
  },
  {
    id: "sspu-mun",
    title: "SSPU Model United Nations",
    role: "Organiser (Two-Day Conference)",
    status: "Upcoming",
    summary:
      "Organising a two-day Model United Nations conference at SSPU, bringing delegates together for policy, debate, and diplomacy.",
  },
];
