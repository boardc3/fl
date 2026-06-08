import { Stagger, StaggerItem } from '@/components/motion/AnimateIn';
import { AccentLine } from '@/components/ui/AccentLine';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
  animated?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  className = '',
  animated = true,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const textClass = light ? 'text-white' : 'text-foxlane-charcoal';
  const descClass = light ? 'text-white/85' : 'text-foxlane-gray/90';

  const inner = (
    <>
      {eyebrow && (
        <p className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-foxlane-orange">
          {eyebrow}
        </p>
      )}
      <AccentLine align={align} className="mb-7" animate={animated} />
      <h2
        className={`text-balance text-[2rem] leading-[1.12] sm:text-4xl md:text-5xl lg:text-[3.35rem] lg:leading-[1.08] ${textClass}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-6 max-w-2xl text-lg leading-[1.7] md:text-xl ${descClass} ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      )}
    </>
  );

  if (!animated) {
    return <div className={`max-w-3xl ${alignClass} ${className}`}>{inner}</div>;
  }

  return (
    <Stagger className={`max-w-3xl ${alignClass} ${className}`} stagger={0.1}>
      {eyebrow && (
        <StaggerItem>
          <p className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-foxlane-orange">
            {eyebrow}
          </p>
        </StaggerItem>
      )}
      <StaggerItem>
        <AccentLine align={align} className="mb-7" />
      </StaggerItem>
      <StaggerItem>
        <h2
          className={`text-balance text-[2rem] leading-[1.12] sm:text-4xl md:text-5xl lg:text-[3.35rem] lg:leading-[1.08] ${textClass}`}
        >
          {title}
        </h2>
      </StaggerItem>
      {description && (
        <StaggerItem>
          <p
            className={`mt-6 max-w-2xl text-lg leading-[1.7] md:text-xl ${descClass} ${align === 'center' ? 'mx-auto' : ''}`}
          >
            {description}
          </p>
        </StaggerItem>
      )}
    </Stagger>
  );
}
