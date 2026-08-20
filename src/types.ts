export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/services/computer-repair'
  | '/services/virus-malware-removal'
  | '/services/data-recovery'
  | '/services/computer-upgrades'
  | '/services/it-support'
  | '/services/network-support'
  | '/services/business-it-support'
  | '/residential-it'
  | '/business-it'
  | '/computer-repair'
  | '/technology-sales'
  | '/security'
  | '/reviews'
  | '/contact'
  | '/faq';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'core' | 'residential' | 'business' | 'security' | 'sales';
  icon: string;
  features: string[];
  commonIssues?: string[];
  whoItIsFor: string;
  ctaText: string;
  popular?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  date: string;
  rating: number;
  serviceType: string;
  content: string;
  clientType: 'Residential' | 'Business';
  verified: boolean;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  badge?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: 'general' | 'repair' | 'business' | 'sales' | 'security';
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  clientCategory: 'residential' | 'business';
  message: string;
  preferredContact: 'phone' | 'email';
}
