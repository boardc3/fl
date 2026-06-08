export type NavLink = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href?: string;
  children?: NavLink[];
};

/** Primary navigation — matches the Foxlane Homes Figma mega-nav */
export const navLeft: NavItem[] = [
  {
    label: 'Find Your Home',
    href: '/where-we-build',
    children: [
      { label: 'Where We Build', href: '/where-we-build' },
      { label: 'Neighborhoods', href: '/neighborhoods' },
      { label: 'Floor Plans', href: '/floorplans' },
      { label: 'Quick Delivery Homes', href: '/quick-delivery' },
      { label: 'Virtual Tours', href: '/virtual-tours' },
    ],
  },
  {
    label: 'Why Foxlane',
    href: '/our-story',
    children: [
      { label: 'Our Story', href: '/our-story' },
      { label: 'Our Process', href: '/our-process' },
      { label: 'Our Team', href: '/our-team' },
      { label: 'Testimonials', href: '/testimonials' },
      { label: 'News', href: '/news' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export const navRight: NavItem[] = [
  { label: 'Gallery', href: '/gallery' },
  { label: 'Schedule a Visit', href: '/schedule-a-visit' },
];

/** Flat list for the mobile overlay */
export const mobileNavigation: NavLink[] = [
  { label: 'Find Your Home', href: '/where-we-build' },
  { label: 'Why Foxlane', href: '/our-story' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Schedule a Visit', href: '/schedule-a-visit' },
];

export const footerNavigation = {
  links: [
    { label: 'Find Your Home', href: '/where-we-build' },
    { label: 'Why Foxlane', href: '/our-story' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Schedule a Visit', href: '/schedule-a-visit' },
  ],
  terms: [
    { label: 'Accessibility', href: '/accessibility' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
  ],
} as const;
