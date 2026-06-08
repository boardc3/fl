import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';
import { CtaSection } from '@/components/home/CtaSection';
import { images, locations } from '@/data/site';

type BrandPageProps = {
  brand: 'foxlane' | 'flh' | 'watermark';
};

const brandContent = {
  foxlane: {
    title: 'Foxlane Homes',
    tagline: 'Luxury homes built for making memories',
    description:
      'Foxlane Homes delivers luxury single-family neighborhoods designed for families who want distinctive floor plans, premium finishes, and communities chosen for lifestyle, schools, and convenience.',
    image: images.brandFoxlane,
    logo: images.logoFoxlaneWhite,
    seoPath: '/foxlane-homes',
  },
  flh: {
    title: 'FLH',
    tagline: 'Curated custom homes for elevated living',
    description:
      'FLH represents Foxlane\'s curated custom home experience — refined architecture, elevated finishes, and personalized design for discerning homeowners seeking something truly distinctive.',
    image: images.brandFlh,
    logo: images.logoFlhWhite,
    seoPath: '/flh',
  },
  watermark: {
    title: 'Watermark',
    tagline: 'Signature 55+ resort lifestyle communities',
    description:
      'Watermark by Foxlane Homes offers signature 55+ resort lifestyle communities where active adults enjoy luxury amenities, low-maintenance living, and a vibrant sense of community.',
    image: images.brandWatermark,
    logo: images.logoWatermarkWhite,
    seoPath: '/watermark',
  },
};

export function BrandPage({ brand }: BrandPageProps) {
  const content = brandContent[brand];

  return (
    <>
      <Seo
        title={content.title}
        description={content.description}
        path={content.seoPath}
        image={content.image}
      />
      <PageHero
        title={content.title}
        description={content.tagline}
        image={content.image}
        imageAlt={`${content.title} luxury homes`}
      >
        <img
          src={content.logo}
          alt={`${content.title} logo`}
          className="mt-8 max-h-16 w-auto"
        />
      </PageHero>

      <section className="mx-auto max-w-3xl px-5 py-16 lg:px-8 lg:py-24">
        <p className="text-lg leading-relaxed text-foxlane-gray">{content.description}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/neighborhoods" variant="secondary">
            View Neighborhoods
          </Button>
          <Button to="/schedule-a-visit">Schedule a Visit</Button>
        </div>
      </section>

      <section className="bg-foxlane-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 text-center lg:px-8">
          <h2 className="text-3xl text-foxlane-charcoal">Where We Build</h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {locations.map((location) => (
              <li
                key={location}
                className="rounded-full bg-white px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-foxlane-charcoal"
              >
                {location}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
