// =============================================================================
// 542 Fitness Center - Site Configuration
// Edit ONLY this file to customize all content across the site.
// All animations, layouts, and styles are controlled by the components.
// =============================================================================

// -- Site-wide settings -------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "542 Fitness Center | Elevate Your Strength",
  description: "Join Nigeria's premier fitness community. 542 Fitness Center offers world-class training facilities in Ibadan and Lagos with professional trainers, state-of-the-art equipment, and a supportive tribe.",
  language: "en",
};

// -- Hero Section -------------------------------------------------------------
export interface HeroNavItem {
  label: string;
  sectionId: string;
  icon: "disc" | "play" | "calendar" | "music";
}

export interface HeroConfig {
  backgroundImage: string;
  brandName: string;
  decodeText: string;
  decodeChars: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryTarget: string;
  ctaSecondary: string;
  ctaSecondaryTarget: string;
  cornerLabel: string;
  cornerDetail: string;
  navItems: HeroNavItem[];
}

export const heroConfig: HeroConfig = {
  backgroundImage: "/hero-bg.jpg",
  brandName: "542 FITNESS",
  decodeText: "ELEVATE YOUR STRENGTH",
  decodeChars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*",
  subtitle: "Join Nigeria's premier fitness community. Transform your body, elevate your mind, become part of the tribe.",
  ctaPrimary: "JOIN THE TRIBE",
  ctaPrimaryTarget: "locations",
  ctaSecondary: "EXPLORE SERVICES",
  ctaSecondaryTarget: "services",
  cornerLabel: "RATED EXCELLENT",
  cornerDetail: "4.7 ★★★★★",
  navItems: [
    { label: "Services", sectionId: "services", icon: "disc" },
    { label: "Gallery", sectionId: "gallery", icon: "play" },
    { label: "Locations", sectionId: "locations", icon: "calendar" },
    { label: "Contact", sectionId: "contact", icon: "music" },
  ],
};

// -- Services Cube Section (formerly Album Cube) ------------------------------
export interface Album {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

export interface AlbumCubeConfig {
  albums: Album[];
  cubeTextures: string[];
  scrollHint: string;
}

export const albumCubeConfig: AlbumCubeConfig = {
  albums: [
    {
      id: 1,
      title: "STRENGTH",
      subtitle: "TRAINING",
      image: "/service-strength.jpg",
    },
    {
      id: 2,
      title: "CARDIO",
      subtitle: "HIIT",
      image: "/service-cardio.jpg",
    },
    {
      id: 3,
      title: "PERSONAL",
      subtitle: "TRAINING",
      image: "/service-pt.jpg",
    },
    {
      id: 4,
      title: "GROUP",
      subtitle: "CLASSES",
      image: "/gallery-1.jpg",
    },
  ],
  cubeTextures: [
    "/logo-cube-1.jpg",
    "/logo-cube-2.jpg",
    "/logo-cube-3.jpg",
    "/logo-cube-4.jpg",
    "/logo-cube-5.jpg",
    "/logo-cube-6.jpg",
  ],
  scrollHint: "SCROLL TO EXPLORE OUR WORLD-CLASS FACILITIES →",
};

// -- Parallax Gallery Section -------------------------------------------------
export interface ParallaxImage {
  id: number;
  src: string;
  alt: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  title: string;
  date: string;
}

export interface ParallaxGalleryConfig {
  sectionLabel: string;
  sectionTitle: string;
  galleryLabel: string;
  galleryTitle: string;
  marqueeTexts: string[];
  endCtaText: string;
  parallaxImagesTop: ParallaxImage[];
  parallaxImagesBottom: ParallaxImage[];
  galleryImages: GalleryImage[];
}

export const parallaxGalleryConfig: ParallaxGalleryConfig = {
  sectionLabel: "THE EXPERIENCE",
  sectionTitle: "WHERE TRANSFORMATION HAPPENS",
  galleryLabel: "FACILITIES",
  galleryTitle: "STATE-OF-THE-ART EQUIPMENT",
  marqueeTexts: [
    "★ 4.7 RATED BY OUR MEMBERS",
    "•",
    "IBADAN • LAGOS",
    "•",
    "PROFESSIONAL TRAINERS",
    "•",
    "JOIN THE TRIBE",
    "•",
  ],
  endCtaText: "START YOUR JOURNEY TODAY →",
  parallaxImagesTop: [
    { id: 1, src: "/gallery-1.jpg", alt: "Group HIIT Training" },
    { id: 2, src: "/gallery-2.jpg", alt: "Strength Training" },
    { id: 3, src: "/gallery-3.jpg", alt: "Wellness Area" },
    { id: 4, src: "/gallery-4.jpg", alt: "Boxing Zone" },
    { id: 5, src: "/trainer-1.jpg", alt: "Elite Trainer" },
    { id: 6, src: "/trainer-2.jpg", alt: "Fitness Expert" },
  ],
  parallaxImagesBottom: [
    { id: 1, src: "/gallery-5.jpg", alt: "Transformation" },
    { id: 2, src: "/gallery-6.jpg", alt: "Functional Training" },
    { id: 3, src: "/service-cardio.jpg", alt: "Cardio Zone" },
    { id: 4, src: "/service-strength.jpg", alt: "Weight Room" },
    { id: 5, src: "/service-pt.jpg", alt: "Personal Training" },
    { id: 6, src: "/hero-bg.jpg", alt: "Main Gym Floor" },
  ],
  galleryImages: [
    { id: 1, src: "/location-ibadan.jpg", title: "IBADAN BRANCH", date: "Oluyole Estate" },
    { id: 2, src: "/location-lagos.jpg", title: "LAGOS - IFAKO", date: "Ifako-Ijaiye" },
    { id: 3, src: "/gallery-1.jpg", title: "GROUP CLASSES", date: "Daily Sessions" },
    { id: 4, src: "/gallery-2.jpg", title: "STRETH ZONE", date: "24/7 Access" },
    { id: 5, src: "/gallery-4.jpg", title: "COMBAT TRAINING", date: "Boxing & MMA" },
    { id: 6, src: "/gallery-3.jpg", title: "WELLNESS CENTER", date: "Recovery & Yoga" },
  ],
};

// -- Locations Section (formerly Tour Schedule) -------------------------------
export interface TourDate {
  id: number;
  date: string;
  time: string;
  city: string;
  venue: string;
  status: "on-sale" | "sold-out" | "coming-soon";
  image: string;
}

export interface TourStatusLabels {
  onSale: string;
  soldOut: string;
  comingSoon: string;
  default: string;
}

export interface TourScheduleConfig {
  sectionLabel: string;
  sectionTitle: string;
  vinylImage: string;
  buyButtonText: string;
  detailsButtonText: string;
  bottomNote: string;
  bottomCtaText: string;
  statusLabels: TourStatusLabels;
  tourDates: TourDate[];
}

export const tourScheduleConfig: TourScheduleConfig = {
  sectionLabel: "OUR LOCATIONS",
  sectionTitle: "FIND YOUR NEAREST 542 FITNESS",
  vinylImage: "/logo-cube-1.jpg",
  buyButtonText: "JOIN NOW",
  detailsButtonText: "VIEW DETAILS",
  bottomNote: "★ 4.7 Rating from 2,500+ Members",
  bottomCtaText: "BECOME A MEMBER →",
  statusLabels: {
    onSale: "OPEN NOW",
    soldOut: "FULL CAPACITY",
    comingSoon: "COMING SOON",
    default: "VISIT US",
  },
  tourDates: [
    {
      id: 1,
      date: "2026.01.01",
      time: "05:00",
      city: "IBADAN",
      venue: "Oluyole Estate Branch",
      status: "on-sale",
      image: "/location-ibadan.jpg",
    },
    {
      id: 2,
      date: "2026.01.01",
      time: "05:00",
      city: "LAGOS",
      venue: "Ifako-Ijaiye Branch",
      status: "on-sale",
      image: "/location-lagos.jpg",
    },
    {
      id: 3,
      date: "2026.03.01",
      time: "06:00",
      city: "LAGOS",
      venue: "Idumota Branch (New)",
      status: "coming-soon",
      image: "/gallery-6.jpg",
    },
  ],
};

// -- Footer Section -----------------------------------------------------------
export interface FooterImage {
  id: number;
  src: string;
}

export interface SocialLink {
  icon: "instagram" | "twitter" | "youtube" | "music";
  label: string;
  href: string;
}

export interface FooterConfig {
  portraitImage: string;
  portraitAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  artistLabel: string;
  artistName: string;
  artistSubtitle: string;
  brandName: string;
  brandDescription: string;
  quickLinksTitle: string;
  quickLinks: string[];
  contactTitle: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  addressLabel: string;
  address: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  subscribeAlertMessage: string;
  copyrightText: string;
  bottomLinks: string[];
  socialLinks: SocialLink[];
  galleryImages: FooterImage[];
}

export const footerConfig: FooterConfig = {
  portraitImage: "/footer-hero.jpg",
  portraitAlt: "542 Fitness Athlete",
  heroTitle: "UNLEASH YOUR POWER",
  heroSubtitle: "The journey to your best self starts with a single step. Take it today.",
  artistLabel: "PREMIUM FITNESS",
  artistName: "542 FITNESS",
  artistSubtitle: "Elevate Your Strength",
  brandName: "542 FITNESS CENTER",
  brandDescription: "Nigeria's premier fitness community with locations in Ibadan and Lagos. We provide world-class facilities, expert trainers, and a supportive tribe to help you achieve your fitness goals.",
  quickLinksTitle: "Quick Links",
  quickLinks: ["Home", "Services", "Locations", "Gallery", "Contact"],
  contactTitle: "Contact Us",
  emailLabel: "Email",
  email: "info@542fitness.ng",
  phoneLabel: "Phone",
  phone: "+234 800 542 0000",
  addressLabel: "Head Office",
  address: "Oluyole Estate, Ibadan, Nigeria",
  newsletterTitle: "Join The Tribe",
  newsletterDescription: "Subscribe for fitness tips, exclusive offers, and community updates.",
  newsletterButtonText: "SUBSCRIBE",
  subscribeAlertMessage: "Welcome to the 542 Fitness Tribe! Check your email for exclusive offers.",
  copyrightText: "© 2026 542 Fitness Center. All rights reserved.",
  bottomLinks: ["Privacy Policy", "Terms of Service", "Careers"],
  socialLinks: [
    { icon: "instagram", label: "Instagram", href: "https://instagram.com/542fitness" },
    { icon: "twitter", label: "Twitter", href: "https://twitter.com/542fitness" },
    { icon: "youtube", label: "YouTube", href: "https://youtube.com/542fitness" },
    { icon: "music", label: "TikTok", href: "https://tiktok.com/@542fitness" },
  ],
  galleryImages: [
    { id: 1, src: "/gallery-1.jpg" },
    { id: 2, src: "/gallery-2.jpg" },
    { id: 3, src: "/gallery-3.jpg" },
    { id: 4, src: "/gallery-4.jpg" },
    { id: 5, src: "/gallery-5.jpg" },
    { id: 6, src: "/gallery-6.jpg" },
  ],
};
