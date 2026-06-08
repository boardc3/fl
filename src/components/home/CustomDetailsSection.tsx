import { AnimateIn } from '@/components/motion/AnimateIn';

export function CustomDetailsSection() {
  return (
    <section className="bg-foxlane-cream py-20 md:py-24">
      <AnimateIn variant="fadeUp" className="mx-auto max-w-[760px] px-6 text-center">
        <h2 className="display-h text-[34px] sm:text-[48px] lg:text-[56px]">
          The <em className="italic">Difference</em> is in the <em className="italic">Custom Details</em>
        </h2>
        <p className="mx-auto mt-6 max-w-[620px] font-body text-[17px] leading-[1.65] text-foxlane-charcoal/85">
          Foxlane Custom Homes feature unmistakable designs, elegant finishes, and impeccable service
          are the cornerstones of our client experience. From the first moment of architectural
          inspiration to the careful selection of materials and finishes, your unique style guides
          every step. This is what it means to be Tailored for You.
        </p>
        <a href="/our-process" className="text-cta mt-8 inline-block">
          Step Into Our Design Process
        </a>
      </AnimateIn>
    </section>
  );
}
