export type NavItem = { label: string; displayLabel?: string; href: string };
export type FactRow = { label: string; value: string };
export type HeroAction = {
  label: string;
  href: string;
  secondary?: boolean;
};
export type ContactPoint = {
  label: string;
  phone?: string;
  fax?: string;
  email?: string;
};

export type BrandLogo = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type CorporateData = {
  slug: string;
  name: string;
  latin: string;
  industry: string;
  location: string;
  postal?: string;
  phone?: string;
  fax?: string;
  email?: string;
  heroEyebrow: string;
  heroCopy: string;
  description: string;
  heroActions: HeroAction[];
  contactIntro: string;
  accent: string;
  dark: string;
  motif: "cable" | "grid" | "electric" | "magnet" | "spring" | "precision" | "green" | "architecture" | "metal" | "living";
  heroImage: string;
  heroImageAlt: string;
  heroCaption: string;
  heroTags: string[];
  inquiryTopics: string[];
  logo?: BrandLogo;
  nav: NavItem[];
  facts: FactRow[];
  contacts?: ContactPoint[];
};
