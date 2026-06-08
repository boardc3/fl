import { Link } from 'react-router-dom';
import { AnimateIn } from '@/components/motion/AnimateIn';
import { FadeImage } from '@/components/ui/FadeImage';
import { asset } from '@/data/site';

const CARDS = [
  { label: 'Explore Neighborhoods', href: '/neighborhoods', image: asset.cardNeighborhoods },
  { label: 'Explore Custom Homes', href: '/floorplans', image: asset.cardCustomHomes },
];

export function ExploreCardsSection() {
  return (
    <section className="bg-foxlane-cream pb-4">
      <div className="mx-auto grid max-w-[1200px] gap-6 px-6 md:grid-cols-2 md:px-10">
        {CARDS.map((card, i) => (
          <AnimateIn key={card.label} variant="fadeUp" delay={i * 0.1}>
            <Link to={card.href} className="group relative block aspect-[4/3] overflow-hidden">
              <FadeImage
                src={card.image}
                alt={card.label}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-luxury group-hover:scale-[1.06]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent transition-opacity duration-500 group-hover:from-black/70"
                aria-hidden="true"
              />
              <div className="absolute bottom-6 left-7 right-7">
                <h3 className="font-serif text-[30px] font-light text-foxlane-cream transition-transform duration-500 ease-luxury group-hover:-translate-y-1 md:text-[40px]">
                  {card.label}
                </h3>
                <span className="mt-1 flex translate-y-2 items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-foxlane-cream/0 transition-all duration-500 ease-luxury group-hover:translate-y-0 group-hover:text-foxlane-cream/90">
                  Discover
                  <svg width="22" height="8" viewBox="0 0 22 8" fill="none" aria-hidden="true">
                    <path
                      d="M0 4h20M20 4l-4-3.5M20 4l-4 3.5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          </AnimateIn>
        ))}
      </div>
    </section>
  );
}
