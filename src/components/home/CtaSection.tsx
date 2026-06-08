import { images } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { AnimateIn } from '@/components/motion/AnimateIn';
import { AccentLine } from '@/components/ui/AccentLine';

export function CtaSection() {
  return (
    <section
      className="relative flex min-h-[560px] items-center overflow-hidden md:min-h-[680px]"
      aria-labelledby="cta-heading"
    >
      <ParallaxImage
        src={images.cta}
        alt="Beautiful Foxlane home exterior at golden hour"
        speed={0.08}
        width={2560}
        height={1440}
        overlay={
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
            <div className="grain-overlay absolute inset-0 opacity-25 mix-blend-overlay" />
          </>
        }
      />

      <div className="relative container-luxury py-24 lg:py-32">
        <div className="max-w-2xl">
          <AnimateIn variant="fadeUp">
            <AccentLine align="left" className="mb-7 bg-white/80" />
            <h2
              id="cta-heading"
              className="text-balance text-[2rem] leading-[1.12] text-white sm:text-4xl md:text-5xl lg:text-[3.25rem]"
            >
              Your New Home is More than Wood and Stone. It&apos;s Your Story.
            </h2>
          </AnimateIn>
          <AnimateIn variant="fadeUp" delay={0.1}>
            <p className="mt-7 text-lg leading-[1.75] text-white/88">
              When it comes to building your home, not only do you need to work with
              a team who shares your passion, vision, and desire to make your dream a
              reality, but also with someone who wants to help build your story.
            </p>
            <p className="mt-4 text-lg text-white/72">
              Start your story by scheduling a visit today.
            </p>
          </AnimateIn>
          <AnimateIn variant="fadeUp" delay={0.2} className="mt-11 flex flex-wrap gap-5">
            <Button to="/schedule-a-visit" variant="secondary">
              Visit a Model Home
            </Button>
            <Button to="/contact" variant="ghost">
              Contact Us
            </Button>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
