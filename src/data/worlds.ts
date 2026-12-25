export type WorldId =
  | "singularity"
  | "atelier"
  | "shipyard"
  | "colosseum"
  | "golden-hour"
  | "assembly"
  | "archive"
  | "signal";

export interface WorldMeta {
  index: number;
  id: WorldId;
  code: string;
  name: string;
  subtitle: string;
  palette: {
    bg: string;
    fg: string;
    accent: string;
    muted: string;
  };
  transitionToNext: string;
  easterEggId: string;
  easterEggHint: string;
  status: "ready" | "coming-soon";
}

export const WORLDS: WorldMeta[] = [
  {
    index: 1,
    id: "singularity",
    code: "01",
    name: "The Singularity",
    subtitle: "Identity",
    palette: {
      bg: "#05060b",
      fg: "#eef1f7",
      accent: "#b6ff3c",
      muted: "#8891a5",
    },
    transitionToNext: "Portal Dive",
    easterEggId: "egg-singularity",
    easterEggHint: "Click the gravitational core when the particles align.",
    status: "ready",
  },
  {
    index: 2,
    id: "atelier",
    code: "02",
    name: "The Design Atelier",
    subtitle: "Vesa Studios",
    palette: {
      bg: "#0b0c10",
      fg: "#f5f6fa",
      accent: "#38bdf8",
      muted: "#94a3b8",
    },
    transitionToNext: "Ink Flood",
    easterEggId: "egg-atelier",
    easterEggHint: "Ripple the hidden chrome seal in the studio.",
    status: "coming-soon",
  },
  {
    index: 3,
    id: "shipyard",
    code: "03",
    name: "The Shipyard",
    subtitle: "Builds",
    palette: {
      bg: "#070a12",
      fg: "#e2e8f0",
      accent: "#22d3ee",
      muted: "#7dd3fc",
    },
    transitionToNext: "Warp Jump",
    easterEggId: "egg-shipyard",
    easterEggHint: "Dock with the unmarked Vector beacon.",
    status: "coming-soon",
  },
  {
    index: 4,
    id: "colosseum",
    code: "04",
    name: "The Neon Colosseum",
    subtitle: "Arenas",
    palette: {
      bg: "#080410",
      fg: "#f8fafc",
      accent: "#ff2e93",
      muted: "#c084fc",
    },
    transitionToNext: "Page Burn into Sunlight",
    easterEggId: "egg-colosseum",
    easterEggHint: "Ignite the secret gate at the end of the track.",
    status: "coming-soon",
  },
  {
    index: 5,
    id: "golden-hour",
    code: "05",
    name: "Golden Hour",
    subtitle: "The Summer of Seventeen",
    palette: {
      bg: "#f6efe2",
      fg: "#2b1e16",
      accent: "#d97706",
      muted: "#785c48",
    },
    transitionToNext: "Constellation Collapse",
    easterEggId: "egg-golden-hour",
    easterEggHint: "Find the pressed wildflower tucked inside the book.",
    status: "ready",
  },
  {
    index: 6,
    id: "assembly",
    code: "06",
    name: "The Assembly",
    subtitle: "Community",
    palette: {
      bg: "#070d14",
      fg: "#e6f1ff",
      accent: "#34d399",
      muted: "#60a5fa",
    },
    transitionToNext: "Rib Extrusion",
    easterEggId: "egg-assembly",
    easterEggHint: "Connect all three founding nodes in one sweep.",
    status: "coming-soon",
  },
  {
    index: 7,
    id: "archive",
    code: "07",
    name: "The Archive",
    subtitle: "Journey & Certificates",
    palette: {
      bg: "#09090d",
      fg: "#ececf1",
      accent: "#a78bfa",
      muted: "#9ca3af",
    },
    transitionToNext: "Skyward Opening",
    easterEggId: "egg-archive",
    easterEggHint: "Tilt the earliest holographic folio.",
    status: "coming-soon",
  },
  {
    index: 8,
    id: "signal",
    code: "08",
    name: "The Signal Tower",
    subtitle: "Contact",
    palette: {
      bg: "#04060c",
      fg: "#f1f5f9",
      accent: "#38bdf8",
      muted: "#94a3b8",
    },
    transitionToNext: "Return to Orbit",
    easterEggId: "egg-signal",
    easterEggHint: "Send a Morse ping from the beacon.",
    status: "coming-soon",
  },
];
