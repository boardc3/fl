import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLeft, navRight, mobileNavigation, type NavItem } from '@/data/navigation';
import { asset, site } from '@/data/site';
import { EASE_LUXURY } from '@/lib/motion';

function NavLinkItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const base =
    'font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-foxlane-charcoal/90 transition-colors duration-300 hover:text-foxlane-orange';

  if (!item.children) {
    return (
      <NavLink
        to={item.href!}
        className={({ isActive }) => `${base} ${isActive ? 'text-foxlane-orange' : ''}`}
      >
        {item.label}
      </NavLink>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link to={item.href!} className={`${base} inline-flex items-center gap-1.5`}>
        {item.label}
      </Link>
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute left-0 top-full z-50 pt-5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.32, ease: EASE_LUXURY }}
          >
            <div className="min-w-[230px] border border-foxlane-charcoal/10 bg-foxlane-cream py-4 shadow-luxury">
              {item.children.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 + i * 0.035, duration: 0.35, ease: EASE_LUXURY }}
                >
                  <Link
                    to={link.href}
                    className="group/dl flex items-center gap-2 px-6 py-2 font-sans text-[12px] font-medium uppercase tracking-[0.16em] text-foxlane-charcoal/75 transition-colors duration-200 hover:text-foxlane-orange"
                  >
                    <span className="h-px w-0 bg-foxlane-orange transition-all duration-300 ease-luxury group-hover/dl:w-4" />
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SocialIcons({ className = '' }: { className?: string }) {
  const icons = [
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
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {icons.map((icon) => (
        <a
          key={icon.label}
          href={icon.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={icon.label}
          className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-foxlane-orange text-white transition-transform duration-300 hover:scale-110"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={icon.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-foxlane-cream/95 backdrop-blur-md transition-[border-color,box-shadow,padding] duration-500 ease-luxury ${
        scrolled
          ? 'border-foxlane-charcoal/10 shadow-[0_10px_30px_-18px_rgba(53,48,45,0.45)]'
          : 'border-transparent'
      }`}
    >
      <div
        className={`mx-auto grid w-full max-w-[1340px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 transition-all duration-500 ease-luxury md:px-10 ${
          scrolled ? 'py-4' : 'py-7'
        }`}
      >
        {/* Left links */}
        <nav className="hidden items-center gap-10 lg:flex" aria-label="Primary">
          {navLeft.map((item) => (
            <NavLinkItem key={item.label} item={item} />
          ))}
        </nav>
        <div className="lg:hidden">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="flex flex-col gap-[5px]"
          >
            <span className="block h-[2px] w-7 bg-foxlane-charcoal" />
            <span className="block h-[2px] w-7 bg-foxlane-charcoal" />
            <span className="block h-[2px] w-7 bg-foxlane-charcoal" />
          </button>
        </div>

        {/* Center logo */}
        <Link to="/" aria-label={`${site.name} home`} className="justify-self-center">
          <img
            src={asset.wordmarkDark}
            alt={site.name}
            className="h-[26px] w-auto md:h-[30px]"
            width={240}
            height={35}
          />
        </Link>

        {/* Right links */}
        <nav className="hidden items-center justify-end gap-10 lg:flex" aria-label="Secondary">
          {navRight.map((item) => (
            <NavLinkItem key={item.label} item={item} />
          ))}
        </nav>
        <div className="lg:hidden" aria-hidden="true" />
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-foxlane-charcoal lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_LUXURY }}
          >
            <div className="flex flex-col items-center pt-12">
              <img src={asset.foxSmall} alt="" className="h-14 w-auto" aria-hidden="true" />
              <img src={asset.wordmark} alt={site.name} className="mt-4 h-6 w-auto" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="mt-4 border-b border-foxlane-orange pb-1 font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-foxlane-orange"
              >
                Close
              </button>
            </div>

            <nav
              className="flex flex-1 flex-col items-center justify-center gap-9"
              aria-label="Mobile navigation"
            >
              {mobileNavigation.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: EASE_LUXURY }}
                >
                  <Link
                    to={link.href}
                    className="font-serif text-[40px] font-light text-foxlane-cream"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-col items-center pb-2">
              <SocialIcons />
              <img
                src={asset.wordmark}
                alt=""
                aria-hidden="true"
                className="mt-8 w-full max-w-[420px] px-6 opacity-95"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
