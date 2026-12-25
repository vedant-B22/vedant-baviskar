export interface CommunityNode {
  id: string;
  title: string;
  role: string;
  status?: string;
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
];
