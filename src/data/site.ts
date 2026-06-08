export const site = {
  name: 'Foxlane Homes',
  tagline: 'We build more than just homes, we build your story.',
  description:
    'Foxlane Homes builds luxury custom homes and communities. Experience a new standard of home building designed around your story.',
  url: 'https://foxlanehomes.com',
  phone: '610.755.1413',
  phoneTel: '+16107551413',
  email: 'info@foxlanehomes.com',
  address: {
    street: '500 Office Center Drive, Suite 200',
    city: 'Fort Washington',
    state: 'PA',
    zip: '19034',
  },
  social: {
    facebook: 'https://www.facebook.com/foxlanehomes',
    instagram: 'https://www.instagram.com/foxlanehomes/',
    pinterest: 'https://www.pinterest.com/foxlanehomes/',
    youtube: 'https://www.youtube.com/channel/UCjDbS6sR7C9WJi3O9hLoUwA/',
    linkedin: 'https://www.linkedin.com/company/foxlane-homes/',
    twitter: 'https://twitter.com/foxlanehomes',
  },
} as const;

/** Local assets exported from the Foxlane Homes Figma file */
export const asset = {
  foxLarge: '/img/fox_large.png',
  foxSmall: '/img/fox_small.png',
  wordmark: '/img/wordmark.png',
  wordmarkDark: '/img/wordmark_dark.png',
  hero: '/img/hero.jpg',
  suede: '/img/suede.jpg',
  linen: '/img/linen.jpg',
  living: '/img/living.jpg',
  greenKitchen: '/img/greenkitchen.jpg',
  woodKitchen: '/img/woodkitchen.jpg',
  cardNeighborhoods: '/img/card_neighborhoods.jpg',
  cardCustomHomes: '/img/card_customhomes.jpg',
  ig: ['/img/ig1.jpg', '/img/ig2.jpg', '/img/ig3.jpg', '/img/ig4.jpg'],
} as const;

/** Locations carousel — Figma "Locations Tailored to Your Lifestyle" */
export const tailoredLocations = [
  { name: 'Philadelphia', image: '/img/city1.jpg' },
  { name: 'Pittsburgh', image: '/img/city2.jpg' },
  { name: 'Coastal Delaware', image: '/img/city3.jpg' },
  { name: 'Indianapolis', image: '/img/city4.jpg' },
  { name: 'State College', image: '/img/city5.jpg' },
  { name: 'Atlanta', image: '/img/city6.jpg' },
] as const;

export const images = {
  hero: 'https://foxlanehomes.com/wp-content/uploads/2025/05/Homepage_Header-scaled.jpg',
  heroFallback:
    'https://foxlanehomes.com/wp-content/uploads/2025/08/DSC_2431_3.jpg',
  process: 'https://foxlanehomes.com/wp-content/uploads/2025/05/Virtual-Tours-Header-scaled.jpg',
  team: 'https://foxlanehomes.com/wp-content/uploads/2025/06/250518_Foxlane_Walnut_010-scaled.jpg',
  cta: 'https://foxlanehomes.com/wp-content/uploads/2025/05/Homepage-Bottom-scaled.jpg',
  brandFoxlane: 'https://foxlanehomes.com/wp-content/uploads/2022/04/autograph-brand.jpg',
  brandFlh: 'https://foxlanehomes.com/wp-content/uploads/2022/04/autograph-brand.jpg',
  brandWatermark: 'https://foxlanehomes.com/wp-content/uploads/2022/04/watermark-brand.jpg',
  logoFoxlaneWhite:
    'https://foxlanehomes.com/wp-content/uploads/2022/04/white_brand-foxlane-logo.png',
  logoFlhWhite:
    'https://foxlanehomes.com/wp-content/uploads/2022/10/FHL_Logo_RGB_White.png',
  logoWatermarkWhite:
    'https://foxlanehomes.com/wp-content/uploads/2022/04/white_brand-watermark.png',
  logoHeader:
    'https://foxlanehomes.com/wp-content/themes/foxlane-homes/images/logo.svg',
  ogImage: 'https://foxlanehomes.com/wp-content/uploads/2021/10/family2.jpg',
  equalHousing:
    'https://foxlanehomes.com/wp-content/uploads/2022/02/Equal-Housing-Logo.png',
  gallery: [
    'https://foxlanehomes.com/wp-content/uploads/2025/06/250518_Foxlane_Walnut_010-scaled.jpg',
    'https://foxlanehomes.com/wp-content/uploads/2025/08/DSC_2431_3.jpg',
    'https://foxlanehomes.com/wp-content/uploads/2025/05/Homepage_Header-scaled.jpg',
    'https://foxlanehomes.com/wp-content/uploads/2025/05/Homepage-Bottom-scaled.jpg',
    'https://foxlanehomes.com/wp-content/uploads/2025/05/Virtual-Tours-Header-scaled.jpg',
    'https://foxlanehomes.com/wp-content/uploads/2021/10/family2.jpg',
  ],
} as const;

export const processSteps = [
  {
    number: '01',
    title: 'Visit a Model Home',
    description:
      'Walk through beautifully designed spaces and experience the quality, craftsmanship, and attention to detail that define every Foxlane home.',
  },
  {
    number: '02',
    title: 'Design Your Dream Home',
    description:
      'Partner with our design team to personalize floor plans, select premium finishes, and create a home tailored to how you live.',
  },
  {
    number: '03',
    title: 'Start Making Memories',
    description:
      'Move into a home built around your story — where every room invites connection, comfort, and the moments that matter most.',
  },
] as const;

export const brands = [
  {
    id: 'foxlane',
    name: 'Foxlane Homes',
    tagline: 'Luxury homes built for making memories',
    href: '/foxlane-homes',
    image: images.brandFoxlane,
    logo: images.logoFoxlaneWhite,
    logoAlt: 'Foxlane Homes logo',
  },
  {
    id: 'flh',
    name: 'FLH',
    tagline: 'Curated custom homes for elevated living',
    href: '/flh',
    image: images.brandFlh,
    logo: images.logoFlhWhite,
    logoAlt: 'FLH logo',
  },
  {
    id: 'watermark',
    name: 'Watermark',
    tagline: 'Signature 55+ resort lifestyle communities',
    href: '/watermark',
    image: images.brandWatermark,
    logo: images.logoWatermarkWhite,
    logoAlt: 'Watermark by Foxlane Homes logo',
  },
] as const;

export const locations = [
  'Philadelphia Metro',
  'Pittsburgh',
  'Coastal Delaware',
  'State College',
  'Indianapolis',
] as const;

export const testimonials = [
  {
    quote:
      'Our house was done three weeks ahead of schedule. The craftsmanship and attention to detail exceeded our expectations.',
    author: 'Stephen F.',
    location: 'Frankford, Delaware',
  },
  {
    quote:
      'From the first model home visit to move-in day, the Foxlane team made the entire process feel guided and personal.',
    author: 'Sarah M.',
    location: 'North Wayne, Pennsylvania',
  },
  {
    quote:
      'We chose Watermark for the resort lifestyle and community. It feels like a permanent vacation without leaving home.',
    author: 'Robert & Linda K.',
    location: 'The Landings',
  },
] as const;
