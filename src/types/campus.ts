export type BadgeTone = "crimson" | "indigo" | "emerald" | "gold";

export interface StatMetric {
  id: string;
  value: string;
  label: string;
  tone: "gold" | "indigo" | "emerald";
}

export interface StudioDivision {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  stack: string;
  summary: string;
  image: string;
  featured?: boolean;
}

export interface FeeTier {
  id: string;
  eyebrow: string;
  title: string;
  price: string;
  description: string;
  popular?: boolean;
  accentTone: "crimson" | "emerald";
  highlights: string[];
}

export type BranchCategory = "all" | "cs" | "me" | "ee" | "civil" | "design";

export interface BranchTrack {
  id: string;
  category: Exclude<BranchCategory, "all">;
  badge: string;
  title: string;
  image: string;
  modules: string[];
  durationNote: string;
}

export interface CampusReel {
  id: string;
  title: string;
  roomLabel: string;
  duration: string;
  elapsed: string;
  progressPct: number;
  image: string;
  caption: string;
}

export interface DeployedProject {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface PlacedAlumni {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
}

export interface ExecutiveLeader {
  id: string;
  role: string;
  name: string;
  credentials: string;
  image: string;
}

export interface CoreMember {
  name: string;
  role: string;
}

export interface CampusInfo {
  legalName: string;
  hindiName: string;
  shortBrand: string;
  tagline: string;
  address: string;
  plusCode: string;
  hours: string;
  rating: string;
  reviewCount: number;
  fiveStarCount: number;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDisplay: string;
  whatsappHref: string;
  email: string;
  mapsUrl: string;
  youtubeHandle: string;
  instagramHandle: string;
}
