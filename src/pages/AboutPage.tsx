import React from 'react';
import {ArrowRight} from 'lucide-react';
import {useDocumentMeta} from '../hooks/useDocumentMeta';
import {TEAM_PLACEHOLDERS} from '../data/siteConfig';
import {AgencyGeometryArtwork, MediaFrame} from '../components/MediaFrame';
import {AveniqLogo} from '../components/AveniqLogo';
import {LinkButton} from '../components/Button';
import {Reveal} from '../components/Reveal';
import portfolioArchImage from '../assets/images/portfolio_showcase_arch_1798630566506.jpg';

const VALUES = [
  {
    number: '01',
    title: 'Clarity Over Complexity',
    description:
      'Good digital work feels effortless to use and straightforward to understand—both for your customers and for your internal team.',
  },
  {
    number: '02',
    title: 'Craft With Purpose',
    description:
      'Visual quality matters only when it serves comprehension, credibility, and commercial progress.',
  },
  {
    number: '03',
    title: 'Honest Partnership',
    description:
      'We communicate plainly about scope, trade-offs, timelines, and performance—never hiding behind inflated promises or vague metrics.',
  },
  {
    number: '04',
    title: 'Continuous Stewardship',
    description:
      'Strong digital presence is maintained, tested, and improved steadily rather than treated as a one-time delivery.',
  },
];

const APPROACH_STEPS = [
  {
    title: 'Listen before prescribing',
    detail: 'We begin by understanding your business model, customers, internal constraints, and practical objectives.',
  },
  {
    title: 'Unite disciplines early',
    detail: 'Engineering, creative direction, and performance marketing collaborate from the first planning session.',
  },
  {
    title: 'Ship cleanly and iterate',
    detail: 'Modular systems allow rapid launch readiness followed by structured refinement and ongoing management.',
  },
];

export function AboutPage() {
  useDocumentMeta({
    title: 'About Us',
    description:
      'Learn about Aveniq Digital—our story, mission, vision, values, and approach to combining technology, creativity, and growth marketing.',
  });

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#EAEAEA] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-display text-[12px] font-semibold tracking-[0.18em] uppercase text-[#4568FF] mb-4">
                About Aveniq Digital
              </p>
              <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#171717]">
                Technology, creativity and growth built as one discipline.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[15.5px] leading-[1.7] text-[#707070]">
                We help startups, growing businesses, e-commerce brands, and established
                organizations establish, manage, and grow their digital presence worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6">
              <MediaFrame
                src={portfolioArchImage}
                alt="Quiet contemporary architectural studio interior representing the calm, intentional aesthetic of Aveniq Digital"
                aspectClass="aspect-[4/3] lg:h-full"
                className="border border-[#EAEAEA] lg:h-full"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <Reveal>
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#4568FF]">
                  Our Story
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717] mt-3 mb-5">
                  Created to replace disconnected digital execution.
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.75] text-[#707070]">
                  <p>
                    Ambitious businesses frequently juggle separate vendors: one team builds the
                    website, another produces creative assets, and a third manages advertising or
                    social channels. Momentum slows when strategy, design, and engineering live in
                    separate rooms.
                  </p>
                  <p>
                    Aveniq Digital was shaped around a more cohesive model—bringing digital
                    development, mobile applications, AI-assisted creative workflows, performance
                    marketing, social management, and creative production into one unified agency
                    partner.
                  </p>
                  <p className="text-[13.5px] text-[#707070]/90 pt-2 border-t border-[#EAEAEA]">
                    Company history note: Founding timeline, regional registration details, and
                    verified milestones are kept editable in this template until supplied by your
                    team.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-24 border-b border-[#EAEAEA] bg-[#F4F5F7]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <Reveal>
              <div className="bg-white border border-[#EAEAEA] p-9 md:p-11 h-full">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#4568FF] mb-4">
                  Our Mission
                </p>
                <h2 className="font-display text-[26px] md:text-[30px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#171717] mb-4">
                  Build digital foundations that genuinely serve business ambition.
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#707070]">
                  To help founders and organizations turn ideas into durable digital products,
                  disciplined brand communication, and steady online growth through thoughtful
                  engineering and creative precision.
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={70}>
              <div className="bg-[#141416] text-white border border-[#141416] p-9 md:p-11 h-full">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#7C96FF] mb-4">
                  Our Vision
                </p>
                <h2 className="font-display text-[26px] md:text-[30px] font-semibold leading-[1.18] tracking-[-0.025em] text-white mb-4">
                  Make thoughtful digital craft accessible across global markets.
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-white/75">
                  To be a trusted long-term partner for modern businesses seeking clarity,
                  intelligent creative workflows, and reliable stewardship in a rapidly shifting
                  digital landscape.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 md:py-28 border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-8">
              <Reveal>
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#4568FF] mb-3">
                  Our Approach
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
                  Practical collaboration from strategy through stewardship.
                </h2>
              </Reveal>
              <div className="divide-y divide-[#EAEAEA] border-y border-[#EAEAEA]">
                {APPROACH_STEPS.map((item, idx) => (
                  <Reveal key={item.title} delayMs={idx * 60}>
                    <div className="py-6">
                      <h3 className="font-display text-[19px] font-semibold text-[#171717] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-[1.65] text-[#707070]">
                        {item.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-square max-w-[500px] lg:ml-auto w-full">
                <AgencyGeometryArtwork />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 md:py-24 border-b border-[#EAEAEA] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="max-w-xl mb-14">
              <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#4568FF] mb-3">
                Our Values
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
                Standards that guide every engagement.
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[#EAEAEA]">
            {VALUES.map((val, idx) => (
              <Reveal key={val.number} delayMs={idx * 50}>
                <div
                  className={`py-8 h-full ${
                    idx > 0 ? 'border-t lg:border-t-0 lg:border-l border-[#EAEAEA] lg:pl-7' : ''
                  } ${idx < 3 ? 'lg:pr-7' : ''}`}
                >
                  <span className="font-display text-[13px] font-semibold text-[#4568FF] tabular-nums block mb-4">
                    {val.number}.
                  </span>
                  <h3 className="font-display text-[19px] font-semibold text-[#171717] mb-2.5 leading-snug">
                    {val.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#707070]">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Identity System Showcase — All 6 Requested Logo Versions */}
      <section className="py-20 md:py-24 border-b border-[#EAEAEA] bg-[#F4F5F7]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#4568FF] mb-3">
                Brand Identity System
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#171717] mb-3">
                Built around a geometric forward-momentum mark.
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#707070]">
                An original scalable SVG monogram constructed from angled structural planes and
                negative space—available in horizontal, stacked, symbol-only, black, white, and
                blue-accent configurations.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-[#EAEAEA] p-8 flex flex-col justify-between min-h-[180px]">
              <span className="text-[12px] text-[#707070]">01 · Primary Horizontal</span>
              <div className="py-6 flex items-center justify-center">
                <AveniqLogo variant="horizontal" tone="blue-accent" size="md" />
              </div>
              <span className="text-[12px] text-[#707070]">Blue Accent on White</span>
            </div>

            <div className="bg-white border border-[#EAEAEA] p-8 flex flex-col justify-between min-h-[180px]">
              <span className="text-[12px] text-[#707070]">02 · Secondary Stacked</span>
              <div className="py-4 flex items-center justify-center">
                <AveniqLogo variant="stacked" tone="blue-accent" size="md" />
              </div>
              <span className="text-[12px] text-[#707070]">Blue Accent on White</span>
            </div>

            <div className="bg-white border border-[#EAEAEA] p-8 flex flex-col justify-between min-h-[180px]">
              <span className="text-[12px] text-[#707070]">03 · Symbol-Only Mark</span>
              <div className="py-4 flex items-center justify-center">
                <AveniqLogo variant="symbol" tone="blue-accent" size="lg" />
              </div>
              <span className="text-[12px] text-[#707070]">Favicon &amp; App Icon Ready</span>
            </div>

            <div className="bg-white border border-[#EAEAEA] p-8 flex flex-col justify-between min-h-[180px]">
              <span className="text-[12px] text-[#707070]">04 · Black Monochrome</span>
              <div className="py-6 flex items-center justify-center">
                <AveniqLogo variant="horizontal" tone="black" size="md" />
              </div>
              <span className="text-[12px] text-[#707070]">Print &amp; Document Systems</span>
            </div>

            <div className="bg-[#171717] border border-[#171717] p-8 flex flex-col justify-between min-h-[180px]">
              <span className="text-[12px] text-white/60">05 · White Monochrome</span>
              <div className="py-6 flex items-center justify-center">
                <AveniqLogo variant="horizontal" tone="white" size="md" />
              </div>
              <span className="text-[12px] text-white/60">Dark &amp; Photography Surfaces</span>
            </div>

            <div className="bg-[#4568FF] border border-[#4568FF] p-8 flex flex-col justify-between min-h-[180px]">
              <span className="text-[12px] text-white/75">06 · Stacked Accent Field</span>
              <div className="py-4 flex items-center justify-center">
                <AveniqLogo variant="stacked" tone="white" size="md" />
              </div>
              <span className="text-[12px] text-white/75">Campaign &amp; Brand Covers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Team (Editable Placeholder Profiles) */}
      <section className="py-20 md:py-28 border-b border-[#EAEAEA] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div className="max-w-xl">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#4568FF] mb-3">
                  Team
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717]">
                  Multidisciplinary capability, kept intentionally agile.
                </h2>
              </div>
              <p className="text-[14px] text-[#707070] max-w-[38ch]">
                Team profiles and headcount below are editable placeholders. Replace them with
                verified leadership details in siteConfig.ts.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_PLACEHOLDERS.map((member, idx) => (
              <Reveal key={member.id} delayMs={idx * 60}>
                <div className="h-full border border-[#EAEAEA] p-7 md:p-8 flex flex-col">
                  <div className="w-16 h-16 bg-[#F4F5F7] border border-[#EAEAEA] flex items-center justify-center font-display text-[18px] font-semibold text-[#171717] mb-6">
                    {member.monogram}
                  </div>
                  <p className="text-[12.5px] font-medium text-[#4568FF] mb-1.5">
                    {member.roleTitle}
                  </p>
                  <h3 className="font-display text-[19px] font-semibold text-[#171717] mb-2">
                    {member.namePlaceholder}
                  </h3>
                  <p className="text-[12.5px] text-[#707070] mb-4">{member.focus}</p>
                  <p className="text-[14.5px] leading-[1.65] text-[#707070] mt-auto">
                    {member.bioPlaceholder}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-[#F4F5F7]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-[28px] md:text-[34px] font-bold tracking-[-0.025em] text-[#171717]">
              Ready to discuss your next digital initiative?
            </h2>
            <p className="text-[15.5px] text-[#707070]">
              Tell us what you&apos;re building and we&apos;ll help map the right scope.
            </p>
          </div>
          <LinkButton to="/contact" variant="primary" size="lg">
            Start a Project
            <ArrowRight className="w-4 h-4" />
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
