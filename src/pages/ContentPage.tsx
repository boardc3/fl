import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';
import { CtaSection } from '@/components/home/CtaSection';
import { AnimateIn } from '@/components/motion/AnimateIn';
import { images, locations } from '@/data/site';

type ContentPageProps = {
  title: string;
  description: string;
  path: string;
  body: readonly string[];
  image?: string;
  cta?: { label: string; href: string };
};

export function ContentPage({
  title,
  description,
  path,
  body,
  image,
  cta,
}: ContentPageProps) {
  return (
    <>
      <Seo title={title} description={description} path={path} image={image} />
      <PageHero title={title} description={description} image={image} compact={!image} />

      <section className="section-padding">
        <AnimateIn className="container-luxury mx-auto max-w-3xl">
        <div className="space-y-7 text-lg leading-[1.8] text-foxlane-gray/90">
          {body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
        {cta && (
          <div className="mt-12">
            <Button to={cta.href} variant="secondary">
              {cta.label}
            </Button>
          </div>
        )}
        </AnimateIn>
      </section>

      <CtaSection />
    </>
  );
}

export const pageContent = {
  neighborhoods: {
    title: 'Neighborhoods',
    description:
      'Browse current and upcoming Foxlane neighborhoods across Philadelphia, Pittsburgh, Coastal Delaware, and beyond.',
    path: '/neighborhoods',
    image: images.hero,
    body: [
      'Every Foxlane neighborhood is carefully selected to offer the right mix of privacy, convenience, and community. Whether you prioritize top-rated schools, access to major roadways, or desirable lifestyle amenities, our communities are chosen with your everyday needs in mind.',
      'Explore active communities across our three brands — Foxlane Homes, FLH, and Watermark — and find the perfect setting for your story.',
    ],
    cta: { label: 'Schedule a Visit', href: '/schedule-a-visit' },
  },
  floorplans: {
    title: 'Floor Plans',
    description:
      'Explore Foxlane floor plans with structural enhancements, exterior options, and personalization choices.',
    path: '/floorplans',
    image: images.process,
    body: [
      'Choose from a collection of thoughtfully designed floor plans across our communities. Each plan offers structural enhancements, exterior customization, and the flexibility to personalize spaces to match how you live.',
      'Use our interactive floorplan tool to visualize options, customize features, and share your selections with our team.',
    ],
    cta: { label: 'Explore Design', href: '/design' },
  },
  whereWeBuild: {
    title: 'Where We Build',
    description: 'Foxlane Homes builds luxury communities across the Mid-Atlantic and Midwest.',
    path: '/where-we-build',
    image: images.cta,
    body: [
      `We build in sought-after locations including ${locations.join(', ')} — each chosen for lifestyle, convenience, and long-term value.`,
      'Contact our team to learn about active communities and upcoming neighborhoods in your preferred area.',
    ],
    cta: { label: 'Contact Us', href: '/contact' },
  },
  quickDelivery: {
    title: 'Quick Delivery Homes',
    description: 'Move into your Foxlane home sooner with available quick delivery homes.',
    path: '/quick-delivery',
    image: images.team,
    body: [
      'Quick Delivery Homes offer the quality and craftsmanship of a Foxlane build with an accelerated timeline — ideal for buyers who want to move in sooner without compromising on design or finishes.',
      'Browse available homes across our communities or contact our sales team for current inventory.',
    ],
    cta: { label: 'Schedule a Visit', href: '/schedule-a-visit' },
  },
  virtualTours: {
    title: 'Virtual Tours',
    description: 'Experience Foxlane homes from anywhere with immersive virtual tours.',
    path: '/virtual-tours',
    image: images.process,
    body: [
      'Our virtual tours let you walk through model homes and explore layouts, finishes, and architectural details from the comfort of your current home.',
      'Ready to see more in person? Schedule a visit to experience the quality firsthand.',
    ],
    cta: { label: 'Schedule a Visit', href: '/schedule-a-visit' },
  },
  careers: {
    title: 'Careers',
    description: 'Join the Foxlane Homes team and help build stories that last a lifetime.',
    path: '/careers',
    body: [
      'Foxlane Homes is a rapidly growing luxury home builder. We\'re looking for passionate professionals who share our commitment to quality, service, and craftsmanship.',
      'If you\'re interested in joining our team, reach out to learn about current opportunities.',
    ],
    cta: { label: 'Contact Us', href: '/contact' },
  },
  news: {
    title: 'News',
    description: 'Stay up to date with the latest news and announcements from Foxlane Homes.',
    path: '/news',
    body: [
      'From new community launches to design studio openings and company milestones, this is where we share the latest from Foxlane Homes.',
      'Follow us on social media or contact our team to stay connected.',
    ],
    cta: { label: 'Contact Us', href: '/contact' },
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'Foxlane Homes privacy policy and data practices.',
    path: '/privacy',
    body: [
      'Foxlane Homes respects your privacy. Information collected through our website is used to respond to inquiries, schedule visits, and improve your experience.',
      'We do not sell personal information to third parties. Contact us with any questions about our privacy practices.',
    ],
  },
  terms: {
    title: 'Terms of Use',
    description: 'Terms and conditions for using the Foxlane Homes website.',
    path: '/terms',
    body: [
      'By using this website, you agree to these terms of use. Content, images, and materials are the property of Foxlane Homes and may not be reproduced without permission.',
      'Floor plans, pricing, and community details are subject to change without notice.',
    ],
  },
} as const;
