export interface Service {
  id: string;
  slug: string;
  /** Fecha (YYYY-MM-DD) del último cambio real de título, copy o FAQs. Alimenta el lastmod del sitemap. */
  dateModified: string;
  title: string;
  titleEn?: string;
  shortTitle: string;
  /** Título corto para tarjetas con foto (home). Si falta, se usa `title`. No es el título SEO. */
  cardTitle?: string;
  cardTitleEn?: string;
  shortDescription?: string;
  shortDescriptionEn?: string;
  description: string;
  descriptionEn?: string;
  longDescription: string;
  longDescriptionEn?: string;
  icon: string;
  image: string;
  category: 'medicina-general' | 'examenes' | 'salud-mujer' | 'laboratorio' | 'tratamientos';
  keywords: string[];
  keywordsEn?: string[];
  features: string[];
  featuresEn?: string[];
  faqs?: { question: string; answer: string }[];
  faqsEn?: { question: string; answer: string }[];
  highlighted?: boolean;
  order: number;
}

export interface Promotion {
  /** Descriptive slug — also the .webp filename and the deep-link anchor. */
  slug: string;
  title: string;
  titleEn: string;
  /** e.g. "$99"; null when the flyer shows no price. */
  price: string | null;
  /** Elaborated description drawn from the flyer. */
  blurb: string;
  blurbEn: string;
  /** What the promotion includes (bullets). */
  includes: string[];
  includesEn: string[];
  /** Descriptive alt for the flyer image. */
  alt: string;
  altEn: string;
  /** Último día de la promo (AAAA-MM-DD, hora de Houston). Pasado ese día deja de mostrarse en el próximo build. */
  validUntil?: string;
  /** Botón de WhatsApp del diálogo: número E.164 sin "+", texto prellenado y etiqueta del botón. */
  whatsapp?: { number: string; text: string; label: string; labelEn: string };
}

export interface ContactInfo {
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  phoneFormatted: string;
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  hours: string;
  hoursWeekday: string;
  hoursWeekend: string;
  googleMapsUrl: string;
  googleMapsEmbed: string;
  googleReviewUrl: string;
  placeId: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface GoogleReview {
  author_name: string;
  rating: number;
  text: string;
  time: number;
  relative_time_description: string;
  profile_photo_url: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  date: string;
  dateModified?: string;
  author: string;
  image?: string;
  featured?: boolean;
  content: string;
  contentEn?: string;
  category?: string;
  categoryEn?: string;
  readTime?: number;
  keywords?: string[];
  keywordsEn?: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  x?: string;
  linkedin?: string;
  youtube?: string;
  tiktok?: string;
  yelp?: string;
  pinterest?: string;
  nextdoor?: string;
  google?: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  baseUrl: string;
  locale: string;
  logoUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface TestimonialData {
  reviews: GoogleReview[];
  averageRating: number;
  totalReviews: number;
}
