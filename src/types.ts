export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: "Flyer" | "Video" | "Globe";
  features: string[];
  recommendedFor: string;
  ctaText: string;
}

export type PortfolioCategory = "all" | "flyers" | "images" | "videos" | "websites";

export interface PortfolioItem {
  id: string;
  title: string;
  category: "flyers" | "images" | "videos" | "websites";
  categoryLabel: string;
  businessType: string;
  image: string;
  isSample: boolean; // Always true for sample projects as requested
  description: string;
  toolsUsed: string[];
  videoUrl?: string; // Optional sample video url or placeholder ID
  aspectRatio?: "square" | "portrait" | "landscape";
}

export interface ContactFormData {
  fullName: string;
  email: string;
  businessName: string;
  serviceNeeded: string;
  message: string;
}

export interface StoredMessage {
  id: string;
  fullName: string;
  email: string;
  businessName: string;
  serviceNeeded: string;
  message: string;
  timestamp: string;
  status?: "new" | "read" | "forwarded";
}

export interface UserProfileConfig {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  photoUrl: string;
  tagline: string;
  heroSubtitle: string;
  aboutIntro: string;
  skills: {
    office: string[];
    digitalAndAI: string[];
    contentCreation: string[];
  };
  socialLinks: {
    whatsapp: string;
    instagram: string;
    facebook: string;
    linkedin: string;
    tiktok: string;
  };
}
