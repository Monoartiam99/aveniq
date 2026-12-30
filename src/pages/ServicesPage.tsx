import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, ArrowUpRight, Check} from 'lucide-react';
import {SERVICES} from '../data/services';
import {useDocumentMeta} from '../hooks/useDocumentMeta';
import {ServiceVisual} from '../components/ServiceVisual';
import {LinkButton} from '../components/Button';
import {Reveal} from '../components/Reveal';

export function ServicesPage() {
  useDocumentMeta({
    title: 'Services',
    description:
      'Explore all six Aveniq Digital capabilities: Digital Development, Mobile Applications, AI Creative & Advertising, Performance Marketing, Social Media Management, and Creative Production.',
  });

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#EAEAEA] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-display text-[12px] font-semibold tracking-[0.18em] uppercase text-[#4568FF] mb-4">
                Services
              </p>
              <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#171717]">
                Six connected capabilities to establish and grow your brand.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[15.5px] leading-[1.7] text-[#707070]">
                Engage a single specialized service or combine development, creative, and
                marketing under one cohesive roadmap.
              </p>
            </div>
          </div>

          {/* Quick Jump Index */}
          <div className="mt-12 pt-8 border-t border-[#EAEAEA] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="group py-2 text-[13.5px] font-medium text-[#707070] hover:text-[#171717] transition-colors flex flex-col gap-1"
              >
                <span className="font-display text-[12px] font-semibold text-[#4568FF] tabular-nums">
                  {service.number}
                </span>
                <span className="group-hover:text-[#4568FF] transition-colors leading-snug">
                  {service.shortTitle}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="divide-y divide-[#EAEAEA]">
        {SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;
          const isDark = service.surface === 'dark';

          return (
            <section
              key={service.id}
              id={service.slug}
              className={`scroll-mt-16 py-20 md:py-28 ${
                isDark
                  ? 'bg-[#141416] text-white'
                  : index % 2 === 0
                    ? 'bg-white text-[#171717]'
                    : 'bg-[#F4F5F7] text-[#171717]'
              }`}
            >
              <div className="max-w-[1280px] mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Reveal>
                      <div
                        className={`overflow-hidden border ${
                          isDark ? 'border-white/10' : 'border-[#EAEAEA]'
                        }`}
                      >
                        <ServiceVisual
                          service={service}
                          aspectClass="aspect-[4/3]"
                        />
                      </div>
                    </Reveal>
                  </div>

                  {/* Narrative & Details Column */}
                  <div
                    className={`lg:col-span-7 space-y-8 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <Reveal delayMs={60}>
                      <div className="space-y-4">
                        <span
                          className={`font-display text-[13px] font-semibold tabular-nums block ${
                            isDark ? 'text-[#7C96FF]' : 'text-[#4568FF]'
                          }`}
                        >
                          {service.number}. {service.shortTitle}
                        </span>
                        <h2
                          className={`font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.03em] ${
                            isDark ? 'text-white' : 'text-[#171717]'
                          }`}
                        >
                          {service.title}
                        </h2>
                        <p
                          className={`text-[16px] leading-[1.7] max-w-[60ch] ${
                            isDark ? 'text-white/75' : 'text-[#707070]'
                          }`}
                        >
                          {service.description}
                        </p>
                      </div>

                      {/* Deliverables + Business Benefits */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                        <div>
                          <h3
                            className={`font-display text-[13px] font-semibold uppercase tracking-[0.1em] mb-4 ${
                              isDark ? 'text-white/80' : 'text-[#171717]'
                            }`}
                          >
                            Deliverables
                          </h3>
                          <ul className="space-y-2.5">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className={`flex items-start gap-2.5 text-[14.5px] ${
                                  isDark ? 'text-white/85' : 'text-[#171717]/90'
                                }`}
                              >
                                <Check
                                  className={`w-4 h-4 shrink-0 mt-1 ${
                                    isDark ? 'text-[#7C96FF]' : 'text-[#4568FF]'
                                  }`}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3
                            className={`font-display text-[13px] font-semibold uppercase tracking-[0.1em] mb-4 ${
                              isDark ? 'text-white/80' : 'text-[#171717]'
                            }`}
                          >
                            Business Benefits
                          </h3>
                          <ul className="space-y-3">
                            {service.benefits.map((benefit) => (
                              <li
                                key={benefit}
                                className={`text-[14.5px] leading-[1.6] ${
                                  isDark ? 'text-white/75' : 'text-[#707070]'
                                }`}
                              >
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Compact 4-Step Delivery Sequence */}
                      <div
                        className={`pt-6 border-t ${
                          isDark ? 'border-white/15' : 'border-[#EAEAEA]'
                        }`}
                      >
                        <h3
                          className={`font-display text-[13px] font-semibold uppercase tracking-[0.1em] mb-4 ${
                            isDark ? 'text-white/80' : 'text-[#171717]'
                          }`}
                        >
                          Delivery Process
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                          {service.process.map((phase, idx) => (
                            <div key={phase.step} className="space-y-1">
                              <p
                                className={`text-[13.5px] font-semibold ${
                                  isDark ? 'text-white' : 'text-[#171717]'
                                }`}
                              >
                                <span
                                  className={`mr-1.5 tabular-nums ${
                                    isDark ? 'text-[#7C96FF]' : 'text-[#4568FF]'
                                  }`}
                                >
                                  0{idx + 1}.
                                </span>
                                {phase.step}
                              </p>
                              <p
                                className={`text-[13px] leading-relaxed ${
                                  isDark ? 'text-white/65' : 'text-[#707070]'
                                }`}
                              >
                                {phase.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="pt-4 flex flex-wrap items-center gap-4">
                        <LinkButton
                          to={`/contact?service=${encodeURIComponent(service.title)}`}
                          variant="primary"
                          size="md"
                        >
                          Enquire About {service.shortTitle}
                          <ArrowRight className="w-4 h-4" />
                        </LinkButton>
                        <Link
                          to={`/services/${service.slug}`}
                          className={`inline-flex items-center gap-1.5 text-[14px] font-medium transition-colors ${
                            isDark
                              ? 'text-white/85 hover:text-[#7C96FF]'
                              : 'text-[#171717] hover:text-[#4568FF]'
                          }`}
                        >
                          View Dedicated Page
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
