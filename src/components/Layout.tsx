import React, {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {Navbar} from './Navbar';
import {Footer} from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({children}: LayoutProps) {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({behavior: 'smooth'});
        return;
      }
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#4568FF] focus:text-white focus:rounded-[4px] focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
