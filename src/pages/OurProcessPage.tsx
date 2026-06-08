import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Button } from '@/components/ui/Button';
import { processSteps, images } from '@/data/site';

export function OurProcessPage() {
  return (
    <>
      <Seo
        title="Our Process"
        description="Discover the Foxlane home building process — guided, rewarding, and focused on you from model home visit to move-in day."
        path="/our-process"
        image={images.process}
      />
      <PageHero
        title="Our Process"
        description="Home building has a reputation for being overwhelming. With our guidance, it can be both rewarding and enjoyable."
        image={images.process}
        imageAlt="Foxlane home building process"
      />

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <article
              key={step.number}
              className="relative border-t-2 border-foxlane-orange pt-8"
            >
              <span className="font-sans text-5xl font-light text-foxlane-orange/30">
                {step.number}
              </span>
              <h2 className="mt-4 text-2xl text-foxlane-charcoal">{step.title}</h2>
              <p className="mt-4 leading-relaxed text-foxlane-gray">{step.description}</p>
              {index < processSteps.length - 1 && (
                <span
                  className="absolute -right-6 top-12 hidden text-foxlane-orange/40 lg:block"
                  aria-hidden="true"
                >
                  →
                </span>
              )}
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-sm bg-foxlane-cream p-10 text-center md:p-14">
          <h2 className="text-3xl text-foxlane-charcoal">Ready to Begin?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foxlane-gray">
            Schedule a visit to a model home and take the first step toward your
            Foxlane story.
          </p>
          <div className="mt-8">
            <Button to="/schedule-a-visit" variant="secondary">
              Schedule a Visit
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
