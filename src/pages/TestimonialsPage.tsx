import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';
import { testimonials, images } from '@/data/site';

export function TestimonialsPage() {
  return (
    <>
      <Seo
        title="Testimonials"
        description="Read what Foxlane homeowners have to say about their home building experience and the quality of their new homes."
        path="/testimonials"
        image={images.ogImage}
      />
      <PageHero
        title="Testimonials"
        description="Don't just take our word for it — hear what homeowners have to say about building with Foxlane."
        image={images.ogImage}
        imageAlt="Foxlane homeowner in their new home"
        compact
      />

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote
              key={item.author}
              className="flex flex-col border-l-2 border-foxlane-orange bg-foxlane-cream p-8"
            >
              <p className="flex-1 text-lg italic leading-relaxed text-foxlane-charcoal">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6">
                <cite className="not-italic">
                  <span className="block font-sans text-sm font-semibold uppercase tracking-[0.1em] text-foxlane-charcoal">
                    {item.author}
                  </span>
                  <span className="text-sm text-foxlane-muted">{item.location}</span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button to="/schedule-a-visit" variant="secondary">
            Start Your Story
          </Button>
        </div>
      </section>
    </>
  );
}
