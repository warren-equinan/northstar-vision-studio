export const site = {
  name: 'Northstar Vision Studio',
  tagline: 'See Differently. Live Beautifully.',
  description: 'A fictional eye-care studio for a software development sandbox.',
  navigation: [
    { label: 'Home', href: '/' }, { label: 'Services', href: '/services' },
    { label: 'Locations', href: '/locations' }, { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

export const heroSubtext = 'Discover expert eye care and timeless eyewear that brings comfort, confidence, and style to every moment.';

export type Service = {
  slug: string; name: string; category: string; summary: string;
  description: string; duration: string;
};
export const services: Service[] = [
  { slug: 'eye-exam', name: 'Comprehensive eye exam', category: 'Eye care', summary: 'A routine check of vision and eye health.', description: 'Discuss your visual needs, review your prescription and learn about the next steps in your care.', duration: '45 min' },
  { slug: 'contact-lens-fitting', name: 'Contact lens fitting', category: 'Eye care', summary: 'Explore lens options for your daily routine.', description: 'A fitting visit considers your prescription, comfort and lens care routine.', duration: '30 min' },
  { slug: 'eyewear-styling', name: 'Eyewear styling', category: 'Eyewear', summary: 'Find frames that suit your style.', description: 'Explore frame shapes, materials and lens options with a member of the studio team.', duration: '25 min' },
  { slug: 'lens-consultation', name: 'Lens consultation', category: 'Eyewear', summary: 'Understand lens options for work and everyday life.', description: 'Discuss lens materials, coatings and prescription requirements before choosing eyewear.', duration: '20 min' },
];
export const locations = [
  { id: 'central', name: 'Central Studio', city: 'Makati', address: 'Demo address — Central district', hours: 'Mon–Sat · 10 AM–7 PM' },
  { id: 'north', name: 'North Studio', city: 'Quezon City', address: 'Demo address — North district', hours: 'Mon–Sat · 10 AM–6 PM' },
  { id: 'east', name: 'East Studio', city: 'Pasig', address: 'Demo address — East district', hours: 'Tue–Sun · 11 AM–7 PM' },
] as const;
export function findService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
