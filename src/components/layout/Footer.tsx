import { Link } from 'react-router-dom';
import { footerNavigation } from '@/data/navigation';
import { asset, site } from '@/data/site';

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-5 font-sans text-[13px] font-bold uppercase tracking-[0.2em] text-foxlane-cream">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              to={link.href}
              className="font-serif text-[24px] font-light text-foxlane-cream/90 transition-colors duration-300 hover:text-foxlane-orange"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SOCIALS = [
  {
    label: 'Instagram',
    href: site.social.instagram,
    path: 'M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 1.62c-3.15 0-3.5.01-4.74.07-.9.04-1.38.19-1.7.32-.43.16-.74.36-1.06.68-.32.32-.52.63-.68 1.06-.13.32-.28.8-.32 1.7-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.04.9.19 1.38.32 1.7.16.43.36.74.68 1.06.32.32.63.52 1.06.68.32.13.8.28 1.7.32 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c.9-.04 1.38-.19 1.7-.32.43-.16.74-.36 1.06-.68.32-.32.52-.63.68-1.06.13-.32.28-.8.32-1.7.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.04-.9-.19-1.38-.32-1.7a2.85 2.85 0 0 0-.68-1.06 2.85 2.85 0 0 0-1.06-.68c-.32-.13-.8-.28-1.7-.32-1.24-.06-1.59-.07-4.74-.07Zm0 2.76a5.42 5.42 0 1 1 0 10.84 5.42 5.42 0 0 1 0-10.84Zm0 1.62a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Zm5.6-1.27a1.27 1.27 0 1 1-2.54 0 1.27 1.27 0 0 1 2.54 0Z',
  },
  {
    label: 'Facebook',
    href: site.social.facebook,
    path: 'M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.48h-1.26c-1.24 0-1.63.78-1.63 1.57v1.87h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z',
  },
  {
    label: 'X',
    href: site.social.twitter,
    path: 'M17.53 3h3.06l-6.69 7.65L21.75 21h-6.16l-4.82-6.3L5.26 21H2.2l7.15-8.18L2.25 3h6.32l4.36 5.77L17.53 3Zm-1.08 16.17h1.7L7.62 4.74H5.8l10.65 14.43Z',
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-foxlane-charcoal text-foxlane-cream" role="contentinfo">
      {/* Oversized fox mark bleeding off the right edge */}
      <img
        src={asset.foxLarge}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-[-3%] w-[44%] max-w-[560px] opacity-95 sm:right-0 lg:w-[34%]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-16 md:px-10 md:py-20">
        {/* Tagline */}
        <p className="display-h max-w-[460px] text-[34px] text-foxlane-orange sm:text-[44px]">
          We build <em className="font-light italic">more</em> than just homes, we build{' '}
          <em className="font-light italic">your story.</em>
        </p>

        {/* Link columns */}
        <div className="mt-12 flex flex-wrap gap-x-20 gap-y-10">
          <FooterCol title="Links" links={footerNavigation.links} />
          <FooterCol title="Terms" links={footerNavigation.terms} />
        </div>

        {/* Wordmark + meta */}
        <div className="mt-14 flex flex-col gap-8">
          <img
            src={asset.wordmark}
            alt={site.name}
            className="w-full max-w-[440px]"
            width={440}
            height={64}
          />
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-foxlane-orange text-white transition-transform duration-300 hover:scale-110"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
            <p className="font-sans text-[12px] font-bold uppercase tracking-[0.18em] text-foxlane-cream/90">
              {site.address.street.replace(', ', ' • ')} • {site.address.city},{' '}
              {site.address.state} {site.address.zip}
            </p>
            <p className="max-w-[520px] font-body text-[11px] leading-relaxed text-foxlane-cream/55">
              This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service
              apply.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
