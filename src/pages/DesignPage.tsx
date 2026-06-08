import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { images, locations } from '@/data/site';

const designFeatures = [
  {
    title: 'Design Studio',
    description:
      'Visit a Foxlane Design Studio to explore materials, finishes, and details firsthand — guided by our expert design team.',
  },
  {
    title: 'Interactive Floor Plans',
    description:
      'Visualize layouts, personalize spaces, and begin shaping a home that reflects how you live with our interactive floorplan tool.',
  },
  {
    title: 'The Foxlane Edit',
    description:
      'Discover expert guidance, curated ideas, and thoughtful inspiration for every part of your home — from kitchens to primary suites.',
  },
];

export function DesignPage() {
  return (
    <>
      <Seo
        title="Design"
        description="Every Foxlane home is built on thoughtful design and personal customization. Explore our Tailored for You design process."
        path="/design"
        image={images.process}
      />
      <PageHero
        title="Tailored For You"
        description="Every Foxlane home is built on a foundation of thoughtful design and personal customization. Design is collaboration, craftsmanship, and creating a home that feels unmistakably yours."
        image={images.process}
        imageAlt="Foxlane design studio with premium finishes"
      />

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          title="Design Is a Journey We Take Together"
          description="From architectural elements and floorplan personalization to finishes, fixtures, and final touches, every decision is supported by professionals who understand luxury, longevity, and livability."
          className="mb-16"
        />

        <div className="grid gap-8 md:grid-cols-3">
          {designFeatures.map((feature) => (
            <article
              key={feature.title}
              className="border border-foxlane-charcoal/10 bg-white p-8 transition-shadow hover:shadow-lg"
            >
              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.15em] text-foxlane-orange">
                {feature.title}
              </h3>
              <p className="mt-4 leading-relaxed text-foxlane-gray">{feature.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button to="/schedule-a-visit" variant="secondary">
            Visit a Design Studio
          </Button>
        </div>
      </section>

      <section className="bg-foxlane-cream py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Where We Build"
            title="Communities Designed Around How You Live"
            description="We carefully select neighborhoods that offer the right mix of privacy, convenience, and community."
          />
          <ul className="mt-12 flex flex-wrap justify-center gap-3">
            {locations.map((location) => (
              <li
                key={location}
                className="rounded-full border border-foxlane-charcoal/15 bg-white px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-foxlane-charcoal"
              >
                {location}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
