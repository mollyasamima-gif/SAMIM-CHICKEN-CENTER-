import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

const NAV_LINKS = [
  { href: '#home', label: 'হোম' },
  { href: '#services', label: 'পরিষেবা' },
  { href: '#products', label: 'পণ্যসমূহ' },
  { href: '#gallery', label: 'গ্যালারি' },
  { href: '#contact', label: 'যোগাযোগ' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#052419]/95 backdrop-blur-md border-b border-[#C99B3B]/20'
          : 'bg-transparent border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-8 px-5 sm:px-8 h-[68px]">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C16C]"
        >
          {BUSINESS_INFO.brandName}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden md:flex items-center gap-7 text-[15px] font-medium text-white/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#E5C16C] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#E5C16C] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C16C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#C99B3B] px-4 py-2 text-sm font-semibold text-[#052419] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5C16C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C16C]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>এখনই কল করুন</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#052419] px-5 pb-6 pt-4">
          <nav aria-label="মোবাইল নেভিগেশন" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center py-3 text-base font-medium text-white/90 border-b border-white/10 hover:text-[#E5C16C] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BUSINESS_INFO.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C99B3B] px-5 py-3 text-base font-semibold text-[#052419] hover:bg-[#E5C16C] transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>এখনই ফোন করুন ({BUSINESS_INFO.phoneDisplay})</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
