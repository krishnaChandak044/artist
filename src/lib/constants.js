/* === Site-wide data and constants === */

export const SITE_CONFIG = {
  name: 'Artist',
  nameHindi: 'Artतिस्ट',
  nameEnglish: 'Art',
  nameDevanagari: 'तिस्ट',
  tagline: 'We Make Brands Impossible to Ignore.',
  description: 'Full-service creative agency. Content. Ads. Branding. Websites. All of it.',
  url: 'https://artistagency.in',
  email: 'hello@artistagency.in',
  phone: '+91 XXXXX XXXXX',
  socials: {
    instagram: 'https://instagram.com/artist',
    linkedin: 'https://linkedin.com/company/artist',
    behance: 'https://behance.net/artist',
    youtube: 'https://youtube.com/@artist',
  },
};

export const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Process', href: '/process' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const SERVICES = [
  {
    slug: 'content-creation',
    title: 'Content Creation',
    shortDesc: 'Reels, photos, carousels, scripts — content that stops the scroll.',
    icon: 'VideoCamera',
    color: 'lavender',
    gradient: 'var(--gradient-lavender)',
  },
  {
    slug: 'meta-paid-ads',
    title: 'Meta & Paid Ads',
    shortDesc: 'Campaigns that convert. Strategy, creative, testing, scaling.',
    icon: 'Megaphone',
    color: 'blush',
    gradient: 'var(--gradient-blush)',
  },
  {
    slug: 'social-media-management',
    title: 'Social Media Management',
    shortDesc: 'Full account handling. Calendar, community, analytics — all covered.',
    icon: 'DeviceMobile',
    color: 'mint',
    gradient: 'var(--gradient-mint)',
  },
  {
    slug: 'branding-identity',
    title: 'Branding & Identity',
    shortDesc: 'Logo, brand kit, guidelines — your visual DNA, crafted to perfection.',
    icon: 'PaintBrush',
    color: 'butter',
    gradient: 'var(--gradient-butter)',
  },
  {
    slug: 'website-building',
    title: 'Website Building',
    shortDesc: 'Design + development. SEO-ready, mobile-first, lightning fast.',
    icon: 'Globe',
    color: 'peach',
    gradient: 'var(--gradient-peach)',
  },
  {
    slug: 'cinematography-video',
    title: 'Cinematography & Video',
    shortDesc: 'Brand films, product videos, reels — motion that moves people.',
    icon: 'FilmStrip',
    color: 'sky',
    gradient: 'linear-gradient(135deg, #B8D4FF 0%, #818CF8 100%)',
  },
];

export const TEAM = [
  {
    name: 'Abhishek Pandey',
    role: 'Founder & Cinematographer',
    philosophy: 'Frames that sell.',
    instagram: '#',
    linkedin: '#',
  },
  {
    name: 'Dhruv Upadhyay',
    role: 'Video Editor',
    philosophy: 'Motion is our language.',
    instagram: '#',
    linkedin: '#',
  },
  {
    name: 'Krishna Chandak',
    role: 'Web Developer & Strategist',
    philosophy: 'Code that converts.',
    instagram: '#',
    linkedin: '#',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    description: 'We learn your brand, study the competition, and build a battle plan.',
  },
  {
    number: '02',
    title: 'Creative Development',
    description: 'Moodboards, content calendars, designs — we build the creative arsenal.',
  },
  {
    number: '03',
    title: 'Execute & Launch',
    description: 'Production, quality check, and a launch that turns heads.',
  },
  {
    number: '04',
    title: 'Grow & Optimise',
    description: 'Weekly reports, A/B tests, and relentless improvement.',
  },
];

export const STATS = [
  { value: '500+', label: 'Creative Hours' },
  { value: '3', label: 'Obsessed Experts' },
  { value: '∞', label: 'End-to-End Delivery' },
  { value: '0', label: 'Mediocre Work' },
];
