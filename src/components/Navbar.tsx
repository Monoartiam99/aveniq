import React, {useEffect, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {Menu, X} from 'lucide-react';
import {AveniqLogo} from './AveniqLogo';
import {LinkButton} from './Button';

const NAV_LINKS = [
  {label: 'Home', to: '/'},
  {label: 'About', to: '/about'},
  {label: 'Services', to: '/services'},
  {label: 'Our Work', to: '/work'},
];

export function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full h-16 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md border-b border-[#EAEAEA]'
          : 'bg-white border-b border-[#EAEAEA]/80'
      }`}
    >
      <div className="max-w-[1280px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <Link
          to="/"
          aria-label="AVENIQ DIGITAL Home"
          className="inline-flex items-center shrink-0 whitespace-nowrap focus-visible:rounded-sm"
        >
          <AveniqLogo variant="horizontal" tone="blue-accent" size="md" />
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                data-active={active ? 'true' : 'false'}
                className={`nav-link-underline text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 py-2 ${
                  active ? 'text-[#171717]' : 'text-[#707070] hover:text-[#171717]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <LinkButton to="/contact" variant="primary" size="sm">
              Contact Us
            </LinkButton>
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#EAEAEA] text-[#171717] hover:bg-[#F4F5F7] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-white border-b border-[#EAEAEA] shadow-sm"
        >
          <nav
            aria-label="Mobile Navigation"
            className="px-6 py-5 flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center min-h-[46px] px-2 text-[16px] font-medium border-b border-[#F4F5F7] transition-colors ${
                    active ? 'text-[#4568FF]' : 'text-[#171717] hover:text-[#4568FF]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4">
              <LinkButton
                to="/contact"
                variant="primary"
                size="md"
                className="w-full"
              >
                Contact Us
              </LinkButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
