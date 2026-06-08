import { AnimateIn } from '@/components/motion/AnimateIn';
import { asset } from '@/data/site';

export function TeamSection() {
  return (
    <section
      className="bg-foxlane-linen bg-cover bg-center py-20 md:py-24"
      style={{ backgroundImage: `url(${asset.linen})` }}
    >
      <AnimateIn variant="fadeUp" className="mx-auto max-w-[720px] px-6 text-center">
        <p className="font-sans text-[15px] font-semibold uppercase tracking-[0.22em] text-foxlane-orange">
          Meet Your
        </p>
        <h2 className="display-h mt-4 text-[34px] sm:text-[48px] lg:text-[56px]">
          Dedicated <em className="italic">Home-Building</em> Team
        </h2>
        <p className="mx-auto mt-6 max-w-[560px] font-body text-[17px] leading-[1.65] text-foxlane-charcoal/85">
          Building a high-quality home needs uncompromised attention from start to finish. Get to
          know the team behind our homes and how we focus our efforts on what matters most to you.
        </p>
        <a href="/our-team" className="text-cta mt-8 inline-block">
          Hear Our Story
        </a>
      </AnimateIn>
    </section>
  );
}
