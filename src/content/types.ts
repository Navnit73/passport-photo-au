import type { PhotoKey } from "@/lib/photos";

export type Cluster =
  | "passport"
  | "visa"
  | "citizenship"
  | "licence"
  | "card"
  | "family"
  | "international"
  | "tool";

export type HeroVariant =
  | "split"
  | "editorial"
  | "ticket"
  | "passport"
  | "camera"
  | "strip"
  | "playful"
  | "document"
  | "print"
  | "stamp"
  | "minimal"
  | "frame"
  | "phone"
  | "blueprint"
  | "tool";

export type Motif =
  | "grid"
  | "dots"
  | "rings"
  | "sun"
  | "wave"
  | "arc"
  | "confetti"
  | "diagonal"
  | "stripes"
  | "halftone"
  | "none";

export type ToolVariant =
  | "card"
  | "editorial"
  | "studio"
  | "minimal"
  | "playful"
  | "print"
  | "dark";

export type SectionKey =
  | "tool"
  | "useCase"
  | "specs"
  | "visuals"
  | "how"
  | "trust"
  | "faq"
  | "unique"
  | "related"
  | "final";

export type UniqueKind =
  | "rules"
  | "checklist"
  | "family"
  | "visaDocs"
  | "stateReality"
  | "cardFacts"
  | "background"
  | "printSheet"
  | "measurements"
  | "blueprint"
  | "workflow"
  | "digital"
  | "formSteps";

export type Chip = { label: string; value: string };

export type HeroData = {
  variant: HeroVariant;
  eyebrow: string;
  h1: string;
  subheading: string;
  ctaLabel: string;
  photo: PhotoKey;
  photoSecondary?: PhotoKey;
  chips: Chip[];
  stamp?: string;
};

export type UseCaseVariant = "split" | "editorial" | "cards" | "stack";

export type UseCaseData = {
  variant: UseCaseVariant;
  eyebrow: string;
  heading: string;
  body: string;
  documentName: string;
  authority: string;
  authorityUrl: string;
  audience: string[];
  bullets: { title: string; text: string }[];
  caveat: string;
};

export type SpecVariant = "card" | "table" | "strip";

export type HowVariant = "steps" | "timeline" | "cards";

export type Step = { title: string; text: string };

export type TrustVariant = "panels" | "band" | "statement";

export type TrustData = {
  variant: TrustVariant;
  eyebrow: string;
  heading: string;
  guaranteeTitle: string;
  guaranteeText: string;
  privacyText: string;
  acceptanceText: string;
};

export type FaqVariant = "accordion" | "cards" | "split";

export type FaqItem = { question: string; answer: string };

export type UniqueItem = {
  title: string;
  text: string;
  meta?: string;
  tone?: "good" | "warning" | "neutral";
  href?: string;
};

export type UniqueData = {
  kind: UniqueKind;
  eyebrow: string;
  heading: string;
  intro: string;
  items: UniqueItem[];
  aside?: {
    title: string;
    text: string;
    bullets?: string[];
  };
};

export type ToolData = {
  variant: ToolVariant;
  heading: string;
  subheading: string;
  ctaLabel: string;
};

export type FinalVariant = "bold" | "split" | "compact";

export type FinalData = {
  variant: FinalVariant;
  eyebrow: string;
  heading: string;
  body: string;
  ctaLabel: string;
};

export type Source = { label: string; url: string };

export type Evidence = {
  query: string;
  clicks?: number;
  impressions?: number;
  position?: number;
};

export type PageVisualItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  caption: string;
};

export type PageVisualsData = {
  eyebrow: string;
  heading: string;
  intro: string;
  items: PageVisualItem[];
};

export type LandingPage = {
  slug: string;
  cluster: Cluster;
  primaryKeyword: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  ogKicker: string;
  motif: Motif;
  sections: SectionKey[];
  hero: HeroData;
  tool: ToolData;
  useCase: UseCaseData;
  specsVariant: SpecVariant;
  visuals?: PageVisualsData;
  howVariant: HowVariant;
  how: Step[];
  trust: TrustData;
  faqVariant: FaqVariant;
  faqs: FaqItem[];
  unique: UniqueData;
  final: FinalData;
  related: string[];
  sources: Source[];
  evidence: Evidence[];
  gapNote?: string;
  noindex?: boolean;
  /** Countries API code the tool and spec start on. Defaults to AU. */
  countryCode?: string;
};
