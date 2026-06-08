import { images, processSteps } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnimateIn, Stagger, StaggerItem } from '@/components/motion/AnimateIn';
import { ParallaxImage } from '@/components/motion/ParallaxImage';

export function ProcessSection() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="process-heading">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[360px] lg:min-h-[720px]">
          <ParallaxImage
            src={images.process}
            alt="Foxlane home design studio with curated finishes and materials"
            speed={0.12}
            width={1280}
            height={960}
            overlay={
              <div className="absolute inset-0 bg-foxlane-charcoal/15 lg:bg-transparent" />
            }
          />
        </div>

        <div className="flex items-center bg-white px-6 py-20 lg:px-14 lg:py-28 xl:px-20">
          <div className="w-full">
            <SectionHeading
              eyebrow="Tailored For You"
              title="Experience the New Standard of Home Building"
              description="Home building has a reputation for being overwhelming. With our guidance, it can be both rewarding and enjoyable."
              align="left"
              className="mb-10 max-w-none"
            />

            <AnimateIn variant="fadeUp" delay={0.1}>
              <p className="mb-12 text-lg leading-relaxed text-foxlane-gray/90">
                With over 20 years of home building experience, we&apos;ve made it
                simpler than ever to build your Foxlane home:
              </p>
            </AnimateIn>

            <Stagger className="relative space-y-10" stagger={0.14}>
              <div
                className="absolute bottom-4 left-[1.35rem] top-4 hidden w-px bg-foxlane-orange/20 lg:block"
                aria-hidden="true"
              />
              {processSteps.map((step) => (
                <StaggerItem key={step.number}>
                  <div className="group flex gap-6 md:gap-8">
                    <span
                      className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-foxlane-orange/30 bg-white font-sans text-sm font-semibold text-foxlane-orange transition-all duration-500 group-hover:border-foxlane-orange group-hover:bg-foxlane-orange group-hover:text-white"
                      aria-hidden="true"
                    >
                      {step.number.replace(/^0+/, '') || step.number}
                    </span>
                    <div className="pt-1">
                      <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-foxlane-charcoal">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-base leading-[1.75] text-foxlane-gray/90">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <AnimateIn variant="fadeUp" delay={0.2} className="mt-14">
              <Button to="/our-process">See Our Process</Button>
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  );
}
