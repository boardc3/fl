import { AnimateIn } from '@/components/motion/AnimateIn';

const STEPS = [
  { number: '01', label: 'Visit a Model Home' },
  { number: '02', label: 'Design Your Dream Home' },
  { number: '03', label: 'Start Making Memories' },
];

export function NewStandardSection() {
  return (
    <section className="bg-foxlane-cream py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <AnimateIn variant="fadeUp" className="mx-auto max-w-[720px] text-center">
          <h2 className="display-h text-[34px] sm:text-[48px] lg:text-[56px]">
            Experience the
            <br />
            <em className="italic">New Standard</em> of Home Building
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] font-body text-[17px] leading-[1.65] text-foxlane-charcoal/85">
            Home building has a reputation for being overwhelming. With our guidance, it can be both
            rewarding and enjoyable. With over 20 years of home building experience, we&rsquo;ve made
            it simpler than ever to build your Foxlane home.
          </p>
          <a href="/our-process" className="text-cta mt-8 inline-block">
            See Our Process
          </a>
        </AnimateIn>

        <div className="mt-16 border-t border-foxlane-charcoal/15">
          <div className="grid grid-cols-1 divide-y divide-foxlane-charcoal/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {STEPS.map((step, i) => (
              <AnimateIn
                key={step.number}
                variant="fadeUp"
                delay={i * 0.1}
                className="group flex flex-col items-center px-6 py-12 text-center"
              >
                <span className="font-serif text-[56px] font-light italic text-foxlane-taupe transition-colors duration-500 ease-luxury group-hover:text-foxlane-orange/70 md:text-[60px]">
                  {step.number}
                </span>
                <span className="mt-3 font-sans text-[15px] font-semibold uppercase tracking-[0.18em] text-foxlane-charcoal">
                  {step.label}
                </span>
                <span className="mt-3 h-px w-0 bg-foxlane-orange transition-all duration-500 ease-luxury group-hover:w-10" />
              </AnimateIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
