import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {AveniqLogo} from './AveniqLogo';
import {SERVICES} from '../data/services';
import {SITE_CONFIG} from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#FFFFFF] border-t border-[#EAEAEA]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#EAEAEA]">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-5">
            <Link to="/" aria-label="AVENIQ DIGITAL Home" className="inline-flex">
              <AveniqLogo variant="horizontal" tone="blue-accent" size="md" />
            </Link>
            <p className="font-display text-[17px] font-semibold text-[#171717] tracking-[-0.01em]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-[14px] leading-relaxed text-[#707070] max-w-[300px]">
              {SITE_CONFIG.promise}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-display text-[13px] font-semibold text-[#171717]">
              Company
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#707070]">
              <li>
                <Link to="/" className="hover:text-[#171717] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#171717] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#171717] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-[#171717] transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#171717] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Six Service Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-[13px] font-semibold text-[#171717]">
              Services
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#707070]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#171717] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Configurable Contact Details */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-[13px] font-semibold text-[#171717]">
              Contact & Social
            </h3>
            <div className="space-y-2.5 text-[14px] text-[#707070]">
              <p>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-[#171717] hover:text-[#4568FF] transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
              <p className="tabular-nums">{SITE_CONFIG.contact.phone}</p>
              <p>{SITE_CONFIG.contact.location}</p>
            </div>
            <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[#707070]">
              {SITE_CONFIG.socials.map((social) =>
                social.href ? (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-0.5 hover:text-[#4568FF] transition-colors whitespace-nowrap"
                  >
                    {social.label}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    key={social.label}
                    to="/contact"
                    title={`${social.label} placeholder (${social.handle}) — configure in siteConfig.ts`}
                    className="inline-flex items-center gap-0.5 hover:text-[#4568FF] transition-colors whitespace-nowrap"
                  >
                    {social.label}
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-[#707070]">
          <p>© {SITE_CONFIG.copyrightYear} Aveniq Digital. All rights reserved.</p>
          <p>Contact details & social URLs are configurable placeholders.</p>
        </div>
      </div>
    </footer>
  );
}
