import { AnimateIn } from '@/components/motion/AnimateIn';
import { asset } from '@/data/site';

export function DesignedSection() {
  return (
    <section
      className="relative overflow-hidden bg-foxlane-suede bg-cover bg-center text-foxlane-cream"
      style={{ backgroundImage: `url(${asset.suede})` }}
    >
      <div className="absolute inset-0 bg-foxlane-suede/35" aria-hidden="true" />
      <div className="relative mx-auto max-w-[760px] px-6 py-20 text-center md:py-24">
        <AnimateIn variant="fadeUp">
          <img src={asset.foxSmall} alt="" aria-hidden="true" className="mx-auto h-16 w-auto" />
          <h2 className="display-h mt-8 text-[34px] text-foxlane-cream sm:text-[48px] lg:text-[56px]">
            <em className="italic">Designed</em> for the way you live
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] font-body text-[17px] leading-[1.65] text-foxlane-cream/90">
            Every Foxlane home is created with intention—balancing comfort, functionality, and
            enduring style. From single-family neighborhoods to 55+ living, our homes are built to
            reflect your lifestyle today and grow with you into the future.
          </p>
          <a href="/where-we-build" className="text-cta mt-9 inline-block !text-foxlane-cream">
            Start Your Story Today
          </a>
        </AnimateIn>
      </div>
    </section>
  );
}
