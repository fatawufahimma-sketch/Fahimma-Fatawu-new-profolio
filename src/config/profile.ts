import { ServiceItem, PortfolioItem, UserProfileConfig } from "../types";

// Generated visual assets imports
import heroVisualImg from "../assets/images/hero_digital_creativity_1786450584457.jpg";
import deraAvatarImg from "../assets/images/student_avatar_dera_1786451606799.jpg";
import flyerSkincareImg from "../assets/images/flyer_skincare_1786450593868.jpg";
import flyerRestaurantImg from "../assets/images/flyer_restaurant_1786450604443.jpg";
import flyerFashionImg from "../assets/images/flyer_fashion_1786450614078.jpg";
import flyerBeautyImg from "../assets/images/flyer_beauty_1786450627189.jpg";
import webMockupRestaurantImg from "../assets/images/web_mockup_restaurant_1786450637464.jpg";
import webMockupBeautyImg from "../assets/images/web_mockup_beauty_1786450649261.jpg";

/**
 * =========================================================================
 * PERSONAL INFORMATION PLACEHOLDERS
 * =========================================================================
 * Profile details updated from attached Dera (Dewi Rahayu) portfolio
 */
export const USER_PROFILE: UserProfileConfig = {
  name: "ABDUL FATAWU FAHIMMA",
  businessName: "ABDUL FATAWU FAHIMMA",
  email: "fatawufahimma@gmail.com",
  phone: "0597808700",
  whatsapp: "233597808700",
  location: "Ghana",
  photoUrl: deraAvatarImg,
  tagline: "Graphic Designer, Photographer & Creative Digital Specialist",
  heroSubtitle: "Hello, I'm Abdul Fatawu Fahimma. I specialize in graphic design, photography, typography editing, and visual marketing solutions.",
  aboutIntro: "Welcome! My name is Abdul Fatawu Fahimma. I offer creative digital services including custom flyer designs, typography editing, video marketing media, and clean website creation tailored for businesses and personal brands.",
  skills: {
    office: [
      "Microsoft Office",
      "Google Workspace",
      "PDF Creation & Formatting",
      "Spreadsheets & Data Entry",
      "Reading & Content Writing"
    ],
    digitalAndAI: [
      "Canva Design",
      "PicsArt Graphic Editor",
      "CapCut Video Editor",
      "Lightroom (Lr) Color Grading",
      "Phonto Typography",
      "AI Content Tools"
    ],
    contentCreation: [
      "Flyer & Banner Design",
      "Typography & Layout Design",
      "Photography & Retouching",
      "Social Media Post Creation",
      "Short Video Editing"
    ]
  },
  socialLinks: {
    whatsapp: "https://wa.me/233597808700",
    instagram: "https://instagram.com/im.deraaa_",
    facebook: "https://facebook.com/Deraa25",
    linkedin: "https://linkedin.com/in/dewirahu",
    tiktok: "https://tiktok.com/@im.deraaa_"
  }
};

/**
 * =========================================================================
 * HERO SECTION ASSETS
 * =========================================================================
 */
export const HERO_VISUAL_IMAGE = heroVisualImg;

/**
 * =========================================================================
 * MY THREE SERVICES (EXACTLY THREE)
 * =========================================================================
 */
export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "flyer-design",
    title: "Business Flyer & Social Media Design",
    shortDesc: "Attractive promotional flyers, product graphics, social media posts, and advertising designs tailored for local businesses.",
    fullDesc: "I create eye-catching graphics that highlight your offers, products, and location clearly. Perfect for Instagram, Facebook, WhatsApp statuses, and printed handbills.",
    iconName: "Flyer",
    features: [
      "Custom flyer design for print & social media",
      "HD resolution graphics for WhatsApp & Instagram",
      "AI-enhanced visual effects & typography",
      "Quick 24-48 hour turnaround"
    ],
    recommendedFor: "Restaurants, beauty salons, fashion boutiques, shops & event organizers",
    ctaText: "Request Flyer Design"
  },
  {
    id: "promotional-videos",
    title: "Business Promotional Videos",
    shortDesc: "Short promotional videos, product advertisements, social media video clips, and AI-assisted marketing videos.",
    fullDesc: "Engaging 15 to 30 second promotional videos designed to grab attention on TikTok, Instagram Reels, and WhatsApp statuses.",
    iconName: "Video",
    features: [
      "Short product promo videos with voiceover & music",
      "Social media video ads (Reels, TikTok, Statuses)",
      "AI-assisted video graphics & script creation",
      "Engaging captions & call-to-actions"
    ],
    recommendedFor: "Product sellers, food joints, cosmetics brands & service providers",
    ctaText: "Request Video Promo"
  },
  {
    id: "simple-websites",
    title: "Simple Business Websites",
    shortDesc: "Clean, attractive, mobile-friendly one-page websites for small businesses that want to establish a credible online presence.",
    fullDesc: "A complete one-page business website featuring your services, location, photos, contact form, and direct WhatsApp chat button.",
    iconName: "Globe",
    features: [
      "100% mobile-friendly responsive layout",
      "Integrated WhatsApp chat & call buttons",
      "Working contact form for client messages",
      "Free domain/hosting guidance included"
    ],
    recommendedFor: "Local shops, salons, consultants, trade businesses & startups",
    ctaText: "Request Business Website"
  }
];

/**
 * =========================================================================
 * PORTFOLIO / SAMPLE PROJECTS GALLERY
 * =========================================================================
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // FLYER SAMPLES
  {
    id: "flyer-skincare",
    title: "Shea Glow Cosmetics Promotional Flyer",
    category: "flyers",
    categoryLabel: "Flyer Sample",
    businessType: "Skincare & Cosmetics",
    image: flyerSkincareImg,
    isSample: true,
    description: "A promotional flyer designed for a local Ghanaian organic skincare shop, showcasing natural shea butter products and a 15% weekend discount offer.",
    toolsUsed: ["AI Image Gen", "Canva", "Google Docs"],
    aspectRatio: "portrait"
  },
  {
    id: "flyer-restaurant",
    title: "Accra Bites Jollof & Grill Promo Flyer",
    category: "flyers",
    categoryLabel: "Flyer Sample",
    businessType: "Restaurant / Food Joint",
    image: flyerRestaurantImg,
    isSample: true,
    description: "Vibrant promotional poster for a local eatery highlighting special Jollof rice combo meals, pricing, and phone order details.",
    toolsUsed: ["AI Flyer Tools", "Pinterest Trends", "Photoshop"],
    aspectRatio: "portrait"
  },
  {
    id: "flyer-fashion",
    title: "Ankara & Kente Boutique Fashion Promo",
    category: "flyers",
    categoryLabel: "Flyer Sample",
    businessType: "Fashion Boutique",
    image: flyerFashionImg,
    isSample: true,
    description: "Elegant marketing banner created for an African fashion boutique announcing their Grand Opening Sale and custom sewing services.",
    toolsUsed: ["AI Prompting", "Canva", "ChatGPT Copywriting"],
    aspectRatio: "portrait"
  },
  {
    id: "flyer-beauty",
    title: "Glamour Braids & Hair Salon Price Flyer",
    category: "flyers",
    categoryLabel: "Flyer Sample",
    businessType: "Hair & Beauty Salon",
    image: flyerBeautyImg,
    isSample: true,
    description: "Professional price list and promo flyer for a local hair braiding studio featuring hairstyle options and appointment contacts.",
    toolsUsed: ["AI Image Generation", "Canva", "Graphic Design"],
    aspectRatio: "portrait"
  },

  // IMAGE SAMPLES
  {
    id: "img-product-photo",
    title: "Handcrafted Shea Butter Product Showcase",
    category: "images",
    categoryLabel: "Product Photography Graphic",
    businessType: "Organic Beauty Products",
    image: flyerSkincareImg,
    isSample: true,
    description: "Clean product showcase graphic with studio lighting effects for social media product posts.",
    toolsUsed: ["AI Image Gen", "Gemini", "Graphic Tools"],
    aspectRatio: "square"
  },
  {
    id: "img-food-photo",
    title: "Ghanaian Gourmet Jollof Dish Graphic",
    category: "images",
    categoryLabel: "Food Product Graphic",
    businessType: "Catering & Restaurants",
    image: flyerRestaurantImg,
    isSample: true,
    description: "High-contrast promotional food graphic designed for Instagram sponsored ads.",
    toolsUsed: ["AI Image Editing", "Canva Pro", "ChatGPT"],
    aspectRatio: "square"
  },
  {
    id: "img-fashion-photo",
    title: "African Print Ankara Collection Graphic",
    category: "images",
    categoryLabel: "Fashion Product Graphic",
    businessType: "Clothing Brand",
    image: flyerFashionImg,
    isSample: true,
    description: "Social media visual advertisement featuring new fashion arrivals and price tags.",
    toolsUsed: ["AI Image Gen", "Pinterest", "Graphic Design"],
    aspectRatio: "square"
  },

  // VIDEO SAMPLES
  {
    id: "vid-product-ad",
    title: "Shea Glow Product Promo Video (30s)",
    category: "videos",
    categoryLabel: "Video Ad Sample",
    businessType: "Cosmetics & Skincare",
    image: flyerSkincareImg,
    isSample: true,
    description: "Short promotional video sample featuring upbeat background music, product text callouts, and WhatsApp order CTA.",
    toolsUsed: ["AI Video Gen", "CapCut", "AI Voiceover"],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // HTML5 sample video
    aspectRatio: "landscape"
  },
  {
    id: "vid-restaurant-ad",
    title: "Accra Bites Food Reel Video Promo",
    category: "videos",
    categoryLabel: "Video Ad Sample",
    businessType: "Restaurant / Food Joint",
    image: flyerRestaurantImg,
    isSample: true,
    description: "Mouth-watering short video ad sample designed for TikTok and Instagram Reels with energetic music.",
    toolsUsed: ["AI Video Tools", "CapCut", "ChatGPT Script"],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    aspectRatio: "landscape"
  },
  {
    id: "vid-beauty-ad",
    title: "Hair Salon Transformation Video Reel",
    category: "videos",
    categoryLabel: "Video Ad Sample",
    businessType: "Beauty & Hair Salon",
    image: flyerBeautyImg,
    isSample: true,
    description: "Before & after style video promotional clip highlighting salon service quality and location.",
    toolsUsed: ["Video Editor", "AI Voice generator"],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    aspectRatio: "landscape"
  },

  // WEBSITE SAMPLES
  {
    id: "web-restaurant",
    title: "Accra Bites Restaurant One-Page Website",
    category: "websites",
    categoryLabel: "Website Sample",
    businessType: "Local Restaurant",
    image: webMockupRestaurantImg,
    isSample: true,
    description: "Clean mobile-friendly website sample for a local restaurant, featuring digital menu, food photos, location map, and WhatsApp ordering button.",
    toolsUsed: ["HTML/CSS/React", "Mobile Responsive", "Google Maps"],
    aspectRatio: "landscape"
  },
  {
    id: "web-beauty",
    title: "Glow Beauty Lounge Website Mockup",
    category: "websites",
    categoryLabel: "Website Sample",
    businessType: "Beauty Salon & Spa",
    image: webMockupBeautyImg,
    isSample: true,
    description: "Modern single-page website layout for a beauty salon featuring service prices, customer reviews, photo gallery, and online booking form.",
    toolsUsed: ["React", "Tailwind CSS", "WhatsApp Integration"],
    aspectRatio: "landscape"
  },
  {
    id: "web-small-shop",
    title: "East Legon Boutique Shop Website",
    category: "websites",
    categoryLabel: "Website Sample",
    businessType: "Retail Shop",
    image: webMockupRestaurantImg,
    isSample: true,
    description: "Minimalist mobile website showcase for a local fashion shop displaying top products with direct WhatsApp order links.",
    toolsUsed: ["React", "Tailwind CSS", "Form Handling"],
    aspectRatio: "landscape"
  }
];

/**
 * =========================================================================
 * WHY CHOOSE ME (EXACTLY FOUR REASONS)
 * =========================================================================
 */
export const WHY_CHOOSE_ME = [
  {
    id: "affordable",
    title: "Affordable",
    desc: "Affordable digital solutions suitable for small businesses and budget-conscious entrepreneurs.",
    iconName: "DollarSign"
  },
  {
    id: "creative",
    title: "Creative",
    desc: "Modern and attractive designs created using up-to-date digital tools, software, and AI technology.",
    iconName: "Sparkles"
  },
  {
    id: "reliable",
    title: "Reliable",
    desc: "Friendly, honest communication and strong commitment to completing projects on time.",
    iconName: "ShieldCheck"
  },
  {
    id: "business-focused",
    title: "Business-Focused",
    desc: "I create content designed specifically to help local businesses promote themselves and attract customers.",
    iconName: "TrendingUp"
  }
];

/**
 * =========================================================================
 * HOW IT WORKS (EXACTLY THREE STEPS)
 * =========================================================================
 */
export const HOW_IT_WORKS = [
  {
    stepNumber: "1",
    title: "Contact Me",
    desc: "Tell me what your business needs — whether it's a flyer, a promo video, or a simple business website.",
    actionText: "Send a message or WhatsApp"
  },
  {
    stepNumber: "2",
    title: "I Create",
    desc: "I design or build the requested digital content using modern tools, AI, and creative techniques.",
    actionText: "Review draft & request edits"
  },
  {
    stepNumber: "3",
    title: "You Receive",
    desc: "You receive the completed high-resolution flyer, video file, or live website link ready to promote your business.",
    actionText: "Start attracting clients"
  }
];
