import { AppData, HeroSlide, Product, CompanyProfile } from './types';

export const DEFAULT_COMPANY: CompanyProfile = {
  name: "Novus Innovations",
  tagline: "Bridging the gap between AI and Reality.",
  mission: "At Novus, we are pioneering the next generation of neural interfaces. Our mission is to democratize access to advanced artificial intelligence through intuitive, human-centric design. Founded in 2024, we are a team of visionaries, engineers, and dreamers dedicated to building a smarter, more connected future.",
  logoUrl: "https://picsum.photos/id/4/800/600",
  email: "partnerships@novus.inc",
  phone: "+1 (415) 555-0199",
  address: "Innovation District, San Francisco, CA",
  linkedin: "https://linkedin.com/company",
  twitter: "https://twitter.com",
  deckUrl: "#"
};

export const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: '1',
    title: "The Future is Now",
    subtitle: "Experience the next evolution in cognitive computing.",
    imageUrl: "https://picsum.photos/id/201/1920/1080",
    ctaText: "Explore Solutions",
    ctaLink: "#products"
  },
  {
    id: '2',
    title: "Enterprise Grade AI",
    subtitle: "Scalable, secure, and ready for global deployment.",
    imageUrl: "https://picsum.photos/id/3/1920/1080",
    ctaText: "Partner With Us",
    ctaLink: "#contact"
  }
];

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: '1',
    title: "Cortex Cloud",
    description: "Our flagship enterprise platform providing real-time neural data processing and predictive analytics for healthcare providers.",
    features: ["Healthcare", "Real-time", "Secure"],
    imageUrl: "https://picsum.photos/id/180/600/400",
    demoLink: "https://example.com",
    docLink: "https://github.com"
  },
  {
    id: '2',
    title: "Novus Edge",
    description: "IoT hardware module that brings powerful AI inference to the edge, reducing latency to under 5ms.",
    features: ["Hardware", "Edge Computing", "IoT"],
    imageUrl: "https://picsum.photos/id/20/600/400",
    demoLink: "https://example.com",
    docLink: "https://github.com"
  },
  {
    id: '3',
    title: "Sentient API",
    description: "A developer-first API allowing seamless integration of our natural language understanding models into any application.",
    features: ["API", "NLP", "Developer Tools"],
    imageUrl: "https://picsum.photos/id/60/600/400",
    demoLink: "https://example.com",
    docLink: "https://github.com"
  }
];

export const DEFAULT_DATA: AppData = {
  company: DEFAULT_COMPANY,
  heroSlides: DEFAULT_SLIDES,
  products: DEFAULT_PRODUCTS
};
