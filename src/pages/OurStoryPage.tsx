import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';
import { images } from '@/data/site';

export function OurStoryPage() {
  return (
    <>
      <Seo
        title="Our Story"
        description="Since 2017, Foxlane Homes has designed and built luxury homes meant to last and create lifelong memories for you and your family."
        path="/our-story"
        image={images.team}
      />
      <PageHero
        title="Our Story"
        description="Since 2017, Foxlane has designed and built homes that are meant to last and create lifelong memories for you and your family."
        image={images.team}
        imageAlt="Foxlane Homes craftsmanship"
      />

      <section className="mx-auto max-w-3xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="prose-spacing space-y-6 text-lg leading-relaxed text-foxlane-gray">
          <p>
            Foxlane Homes is a luxury custom home builder founded on a simple belief:
            when you walk into your Foxlane home, it feels like the place where your
            story begins.
          </p>
          <p>
            With over 20 years of home building experience across our leadership
            team, we&apos;ve made it simpler than ever to build a home that reflects
            how you want to live — with distinctive floor plans, thoughtful
            architectural details, and premium finishes that balance beauty and
            functionality.
          </p>
          <p>
            We believe your dream home should also be in a location that supports
            your lifestyle. That&apos;s why we carefully select neighborhoods across
            Philadelphia, Pittsburgh, Coastal Delaware, State College, and
            Indianapolis that offer the right mix of privacy, convenience, and
            community.
          </p>
          <p>
            Today, Foxlane Homes operates three distinct brands — Foxlane Homes, FLH,
            and Watermark — each crafted for a different chapter of life, but united
            by the same commitment to quality, service, and storytelling through
            design.
          </p>
        </div>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button to="/our-process">Our Process</Button>
          <Button to="/our-team">Meet Our Team</Button>
        </div>
      </section>
    </>
  );
}
