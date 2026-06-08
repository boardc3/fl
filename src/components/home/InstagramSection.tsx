import { AnimateIn } from '@/components/motion/AnimateIn';
import { FadeImage } from '@/components/ui/FadeImage';
import { asset, site } from '@/data/site';

export function InstagramSection() {
  return (
    <section className="bg-foxlane-cream pt-6">
      <AnimateIn variant="fadeUp" className="px-6 pb-10 text-center md:pb-12">
        <h2 className="display-h text-[34px] sm:text-[48px] lg:text-[56px]">
          Follow us on <em className="italic">Instagram</em>
        </h2>
      </AnimateIn>

      <div className="grid grid-cols-2 md:grid-cols-4">
        {asset.ig.map((src, i) => (
          <a
            key={src}
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Foxlane Homes on Instagram, photo ${i + 1}`}
            className="group relative block aspect-[3/2] overflow-hidden"
          >
            <FadeImage
              src={src}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-foxlane-charcoal/0 transition-colors duration-300 group-hover:bg-foxlane-charcoal/25">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-foxlane-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              >
                <path d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 4.38a5.42 5.42 0 1 0 0 10.84 5.42 5.42 0 0 0 0-10.84Zm0 1.62a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Zm5.6-1.27a1.27 1.27 0 1 1-2.54 0 1.27 1.27 0 0 1 2.54 0Z" />
              </svg>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
