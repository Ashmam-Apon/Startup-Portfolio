export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  features: string[]; // renamed from tags for better context
  imageUrl: string;
  demoLink?: string;
  docLink?: string; // renamed from repoLink
}

export interface CompanyProfile {
  name: string;
  tagline: string;
  mission: string; // Longer description
  logoUrl: string; // or Hero Image for About section
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  twitter: string;
  deckUrl: string; // Pitch Deck
}

export interface AppData {
  company: CompanyProfile;
  heroSlides: HeroSlide[];
  products: Product[];
}

export type Theme = 'light' | 'dark';
