import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {SERVICES} from '../data/services';
import {PROJECTS, PROJECT_CATEGORIES, ProjectCategory} from '../data/projects';
import {FAQ_ITEMS, TESTIMONIAL_PLACEHOLDERS} from '../data/siteConfig';
import {useDocumentMeta} from '../hooks/useDocumentMeta';
import {LinkButton} from '../components/Button';
import {MediaFrame, AgencyGeometryArtwork} from '../components/MediaFrame';
import {ServiceVisual} from '../components/ServiceVisual';
import {ProjectCard} from '../components/ProjectCard';
import {FaqAccordion} from '../components/FaqAccordion';
import {Reveal} from '../components/Reveal';
import {AveniqSymbol} from '../components/AveniqLogo';
import heroImage from '../assets/images/hero_aveniq_abstract_1798630565260.jpg';

const PILLARS = [
  {
    number: '01',
    title: 'Technology',
    description:
      'Resilient websites, mobile applications, and technical systems engineered for speed, reliability, and long-term adaptability.',
  },
  {
    number: '02',
    title: 'Creativity',
    description:
      'Editorial design direction, video editing, and modern visual production crafted to make your brand clear and memorable.',
  },
  {
    number: '03',
    title: 'Growth',
    description:
      'Focused paid advertising, social media consistency, and ongoing optimization connecting digital presence with business momentum.',
  },
];

const ADVANTAGES = [
  {
    number: '01',
    title: 'Technology Meets Creativity',
    description:
      'Engineering and art direction sit under one roof, so digital products look refined and perform cleanly from day one.',
  },
  {
    number: '02',
    title: 'Complete Digital Solutions',
    description:
      'From initial website architecture and apps to advertising, social channels, and video production—everything works in alignment.',
  },
  {
    number: '03',
    title: 'Business-Focused Strategy',
    description:
      'Every design decision, campaign structure, and deliverable ties back to clear commercial objectives rather than surface trends.',
  },
  {
    number: '04',
    title: 'Ongoing Management and Support',
    description:
      'Launch is the starting line. We stay available for maintenance, creative refreshes, publishing cadence, and technical care.',
  },
  {
    number: '05',
    title: 'Transparent Collaboration',
    description:
      'Straightforward timelines, clear scope definitions, honest reporting, and direct communication with our team—no chatbots or automated queues—across international time zones.',
  },
];

const PROCESS_STAGES = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business, goals and challenges.',
  },
  {
    number: '02',
    title: 'Strategize',
    description: 'Build the right digital and creative strategy.',
  },
  {
    number: '03',
    title: 'Create',
    description: 'Design and develop the solution.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Deploy, publish and execute.',
  },
  {
    number: '05',
    title: 'Grow',
    description: 'Manage, optimize and improve continuously.',
  },
];

export function HomePage() {
  useDocumentMeta({
    title: 'AVENIQ DIGITAL — Make Digital Matter',
    description:
      'We build digital experiences, create intelligent solutions and manage growth for ambitious businesses worldwide.',
  });

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS.slice(0, 4)
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-white">
      {/* SECTION 2: HERO */}
      <section className="relative overflow-hidden border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-14 pb-16 md:pt-20 md:pb-24 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="space-y-4">
                <p className="font-display text-[12px] font-semibold tracking-[0.18em] uppercase text-[#4568FF]">
                  Your Digital Growth Partner
                </p>

                <h1 className="font-display text-[clamp(2.65rem,5.2vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#171717]">
                  Make Digital Matter.
                </h1>

                <p className="font-display text-[20px] md:text-[23px] font-medium leading-[1.35] tracking-[-0.015em] text-[#262626] max-w-[26ch]">
                  We build digital experiences that move businesses forward.
                </p>

                <p className="text-[16px] leading-[1.7] text-[#5C5C5C] max-w-[50ch]">
                  From powerful websites and applications to intelligent advertising and creative
                  marketing, we help businesses build, manage and grow their digital presence.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <LinkButton to="/contact" variant="primary" size="lg">
                  Start a Project
                  <ArrowRight className="w-4 h-4" />
                </LinkButton>
                <LinkButton to="/services" variant="secondary" size="lg">
                  Explore Our Services
                </LinkButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative border border-[#EAEAEA] bg-white overflow-hidden">
                <MediaFrame
                  src={heroImage}
                  alt="Abstract minimalist architectural 3D sculpture made of frosted glass, brushed silver rings, and matte white planes with subtle electric blue edge lighting"
                  aspectClass="aspect-[16/11] lg:aspect-[4/3]"
                  loading="eager"
                  fetchPriority="high"
                  fallbackLabel="AVENIQ DIGITAL — Architectural Glass & Chrome Form"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[12px] text-[#707070]">
                <span>Global Digital Agency</span>
                <span>Technology · Creativity · Marketing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITY INDEX STRIP */}
      <nav
        aria-label="Core Capabilities"
        className="border-b border-[#EAEAEA] bg-[#F4F5F7]/65"
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 divide-[#EAEAEA] -mx-6 md:-mx-10 px-6 md:px-10">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex items-center gap-3 py-4 pr-4 text-[13px] font-medium text-[#171717] hover:text-[#4568FF] transition-colors min-h-[44px]"
                >
                  <span className="font-display text-[12px] font-semibold text-[#4568FF] tabular-nums">
                    {service.number}
                  </span>
                  <span className="truncate">{service.shortTitle}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* SECTION 3: INTRODUCTION */}
      <section className="py-20 md:py-28 border-b border-[#EAEAEA] bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-16">
              <div className="lg:col-span-7">
                <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#171717]">
                  Your vision. Our digital expertise.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[16px] leading-[1.7] text-[#707070]">
                  We bring development, creative thinking and digital marketing together to help
                  ambitious businesses turn ideas into meaningful digital experiences.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#EAEAEA]">
            {PILLARS.map((pillar, index) => (
              <Reveal key={pillar.number} delayMs={index * 70}>
                <div
                  className={`py-9 md:py-11 flex flex-col h-full ${
                    index > 0 ? 'border-t md:border-t-0 md:border-l border-[#EAEAEA] md:pl-10' : ''
                  } ${index < 2 ? 'md:pr-10' : ''}`}
                >
                  <span className="font-display text-[13px] font-semibold tracking-[0.06em] text-[#4568FF] tabular-nums mb-5">
                    {pillar.number}.
                  </span>
                  <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[#171717] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#707070] max-w-[38ch]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: SERVICES (Asymmetric Editorial Bento) */}
      <section id="services" className="py-20 md:py-28 bg-[#F4F5F7] border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] mb-4">
                  Everything you need to grow online.
                </h2>
                <p className="text-[16px] leading-[1.65] text-[#707070]">
                  One digital partner. Multiple ways to move your business forward.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#171717] hover:text-[#4568FF] transition-colors whitespace-nowrap shrink-0"
              >
                All service details
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Row 1: Wide (7 cols) + Narrow (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 01 Digital Development — Featured Horizontal Split */}
            <Reveal className="lg:col-span-7">
              <article className="group h-full bg-white border border-[#EAEAEA] flex flex-col overflow-hidden transition-colors duration-200 hover:border-[#171717]/30">
                <ServiceVisual
                  service={SERVICES[0]}
                  aspectClass="aspect-[16/9]"
                  className="border-b border-[#EAEAEA]"
                />
                <div className="p-7 md:p-9 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="font-display text-[13px] font-semibold text-[#4568FF] tabular-nums">
                      {SERVICES[0].number}. {SERVICES[0].shortTitle}
                    </span>
                  </div>
                  <h3 className="font-display text-[25px] md:text-[28px] font-semibold tracking-[-0.02em] text-[#171717] mb-3">
                    {SERVICES[0].title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#707070] mb-6 max-w-[54ch]">
                    {SERVICES[0].summary}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13.5px] text-[#171717]/85 mb-8">
                    {SERVICES[0].deliverables.map((item) => (
                      <span key={item} className="py-1 border-b border-[#F4F5F7]">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <Link
                      to={`/services/${SERVICES[0].slug}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#171717] group-hover:text-[#4568FF] transition-colors"
                    >
                      Learn More
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* 02 Mobile Applications — Vertical Editorial Feature */}
            <Reveal delayMs={70} className="lg:col-span-5">
              <article className="group h-full bg-white border border-[#EAEAEA] flex flex-col overflow-hidden transition-colors duration-200 hover:border-[#171717]/30">
                <ServiceVisual
                  service={SERVICES[1]}
                  aspectClass="aspect-[4/3]"
                  className="border-b border-[#EAEAEA]"
                />
                <div className="p-7 md:p-8 flex flex-col flex-1">
                  <span className="font-display text-[13px] font-semibold text-[#4568FF] tabular-nums mb-3">
                    {SERVICES[1].number}. {SERVICES[1].shortTitle}
                  </span>
                  <h3 className="font-display text-[23px] font-semibold tracking-[-0.02em] text-[#171717] mb-3">
                    {SERVICES[1].title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#707070] mb-6">
                    {SERVICES[1].summary}
                  </p>
                  <p className="text-[13px] leading-relaxed text-[#707070] mb-7">
                    {SERVICES[1].deliverables.join(' · ')}
                  </p>
                  <div className="mt-auto">
                    <Link
                      to={`/services/${SERVICES[1].slug}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#171717] group-hover:text-[#4568FF] transition-colors"
                    >
                      Learn More
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* 03 AI Creative & Advertising — Minimal White Light Card */}
            <Reveal className="lg:col-span-5">
              <article className="group h-full bg-white border border-[#EAEAEA] flex flex-col overflow-hidden transition-colors duration-200 hover:border-[#171717]/30">
                <ServiceVisual
                  service={SERVICES[2]}
                  aspectClass="aspect-[4/3]"
                  className="border-b border-[#EAEAEA]"
                />
                <div className="p-7 md:p-8 flex flex-col flex-1">
                  <span className="font-display text-[13px] font-semibold text-[#4568FF] tabular-nums mb-3">
                    {SERVICES[2].number}. {SERVICES[2].shortTitle}
                  </span>
                  <h3 className="font-display text-[23px] font-semibold tracking-[-0.02em] text-[#171717] mb-3">
                    {SERVICES[2].title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#707070] mb-6">
                    {SERVICES[2].summary}
                  </p>
                  <p className="text-[13px] leading-relaxed text-[#707070] mb-7">
                    {SERVICES[2].deliverables.join(' · ')}
                  </p>
                  <div className="mt-auto">
                    <Link
                      to={`/services/${SERVICES[2].slug}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#171717] group-hover:text-[#4568FF] transition-colors"
                    >
                      Learn More
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* 04 Performance Marketing — Selective Dark Contrast Feature */}
            <Reveal delayMs={70} className="lg:col-span-7">
              <article className="group h-full bg-[#141416] text-white border border-[#141416] flex flex-col overflow-hidden">
                <ServiceVisual
                  service={SERVICES[3]}
                  aspectClass="aspect-[16/9]"
                  className="border-b border-white/10"
                />
                <div className="p-7 md:p-9 flex flex-col flex-1">
                  <span className="font-display text-[13px] font-semibold text-[#7C96FF] tabular-nums mb-3">
                    {SERVICES[3].number}. {SERVICES[3].shortTitle}
                  </span>
                  <h3 className="font-display text-[25px] md:text-[28px] font-semibold tracking-[-0.02em] text-white mb-3">
                    {SERVICES[3].title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-white/75 mb-6 max-w-[54ch]">
                    {SERVICES[3].summary}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13.5px] text-white/85 mb-8">
                    {SERVICES[3].deliverables.map((item) => (
                      <span key={item} className="py-1 border-b border-white/10">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <Link
                      to={`/services/${SERVICES[3].slug}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white group-hover:text-[#7C96FF] transition-colors"
                    >
                      Learn More
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* 05 Social Media Management — Clean Graphic Grid Split */}
            <Reveal className="lg:col-span-6">
              <article className="group h-full bg-white border border-[#EAEAEA] flex flex-col overflow-hidden transition-colors duration-200 hover:border-[#171717]/30">
                <ServiceVisual
                  service={SERVICES[4]}
                  aspectClass="aspect-[16/10]"
                  className="border-b border-[#EAEAEA]"
                />
                <div className="p-7 md:p-8 flex flex-col flex-1">
                  <span className="font-display text-[13px] font-semibold text-[#4568FF] tabular-nums mb-3">
                    {SERVICES[4].number}. {SERVICES[4].shortTitle}
                  </span>
                  <h3 className="font-display text-[23px] font-semibold tracking-[-0.02em] text-[#171717] mb-3">
                    {SERVICES[4].title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#707070] mb-5">
                    {SERVICES[4].summary}
                  </p>
                  <p className="text-[13px] leading-relaxed text-[#707070] mb-7">
                    {SERVICES[4].deliverables.join(' · ')}
                  </p>
                  <div className="mt-auto">
                    <Link
                      to={`/services/${SERVICES[4].slug}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#171717] group-hover:text-[#4568FF] transition-colors"
                    >
                      Learn More
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* 06 Creative Production — Documentary Photo Card */}
            <Reveal delayMs={70} className="lg:col-span-6">
              <article className="group h-full bg-white border border-[#EAEAEA] flex flex-col overflow-hidden transition-colors duration-200 hover:border-[#171717]/30">
                <ServiceVisual
                  service={SERVICES[5]}
                  aspectClass="aspect-[16/10]"
                  className="border-b border-[#EAEAEA]"
                />
                <div className="p-7 md:p-8 flex flex-col flex-1">
                  <span className="font-display text-[13px] font-semibold text-[#4568FF] tabular-nums mb-3">
                    {SERVICES[5].number}. {SERVICES[5].shortTitle}
                  </span>
                  <h3 className="font-display text-[23px] font-semibold tracking-[-0.02em] text-[#171717] mb-3">
                    {SERVICES[5].title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#707070] mb-5">
                    {SERVICES[5].summary}
                  </p>
                  <p className="text-[13px] leading-relaxed text-[#707070] mb-7">
                    {SERVICES[5].deliverables.join(' · ')}
                  </p>
                  <div className="mt-auto">
                    <Link
                      to={`/services/${SERVICES[5].slug}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#171717] group-hover:text-[#4568FF] transition-colors"
                    >
                      Learn More
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY AVENIQ */}
      <section className="py-20 md:py-28 border-b border-[#EAEAEA] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <Reveal>
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#4568FF] mb-4">
                  Why Aveniq
                </p>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] mb-6">
                  Built around your ambition.
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#707070] mb-10 max-w-[44ch]">
                  We avoid fragmented vendors and rigid templates. Every engagement pairs clear
                  strategic structure with direct, senior-minded execution.
                </p>
              </Reveal>
              <div className="mt-auto aspect-square max-w-[460px] w-full">
                <AgencyGeometryArtwork />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="divide-y divide-[#EAEAEA] border-y border-[#EAEAEA]">
                {ADVANTAGES.map((adv, index) => (
                  <Reveal key={adv.number} delayMs={index * 50}>
                    <div className="py-7 grid grid-cols-12 gap-4 items-start">
                      <span className="col-span-2 sm:col-span-1 font-display text-[14px] font-semibold text-[#4568FF] tabular-nums pt-1">
                        {adv.number}.
                      </span>
                      <div className="col-span-10 sm:col-span-11 space-y-2">
                        <h3 className="font-display text-[20px] md:text-[22px] font-semibold tracking-[-0.02em] text-[#171717]">
                          {adv.title}
                        </h3>
                        <p className="text-[15px] leading-[1.65] text-[#707070] max-w-[58ch]">
                          {adv.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: SELECTED WORK */}
      <section className="py-20 md:py-28 border-b border-[#EAEAEA] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10">
              <div className="max-w-2xl">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#4568FF] mb-4">
                  Selected Work
                </p>
                <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#171717] mb-3">
                  Good ideas deserve exceptional execution.
                </h2>
                <p className="text-[14.5px] text-[#707070]">
                  The projects below are clearly labeled concept demonstrations created to
                  illustrate our design and technical capabilities.
                </p>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#171717] hover:text-[#4568FF] transition-colors whitespace-nowrap shrink-0"
              >
                Explore all work
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Interactive Category Filter Bar */}
          <div
            role="group"
            aria-label="Filter concept projects by category"
            className="flex items-center gap-2 overflow-x-auto pb-2 mb-12 border-b border-[#EAEAEA]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-3 text-[14px] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer min-h-[44px] ${
                    active
                      ? 'border-[#4568FF] text-[#171717]'
                      : 'border-transparent text-[#707070] hover:text-[#171717]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 60}>
                <ProjectCard project={project} aspectClass="aspect-[16/10]" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: OUR PROCESS */}
      <section className="py-20 md:py-28 border-b border-[#EAEAEA] bg-[#F4F5F7]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="max-w-2xl mb-16">
              <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#4568FF] mb-4">
                Our Process
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#171717]">
                From first idea to lasting impact.
              </h2>
            </div>
          </Reveal>

          <div className="relative">
            {/* Horizontal connecting line on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[21px] left-0 right-0 h-[1px] bg-[#D6D8DD]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
              {PROCESS_STAGES.map((stage, index) => (
                <Reveal key={stage.number} delayMs={index * 65}>
                  <div className="relative flex flex-col">
                    <div className="relative z-10 inline-flex items-center justify-center w-11 h-11 bg-white border border-[#EAEAEA] font-display text-[13px] font-semibold text-[#171717] tabular-nums mb-6">
                      <span className="text-[#4568FF]">{stage.number}</span>
                    </div>
                    <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#171717] mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-[#707070]">
                      {stage.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: TESTIMONIALS (Honest Clearly Marked Placeholders) */}
      <section className="py-20 md:py-28 border-b border-[#EAEAEA] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
              <div className="lg:col-span-7">
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#4568FF] mb-4">
                  Client Voices
                </p>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#171717]">
                  Good work speaks through the people behind it.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14.5px] leading-[1.65] text-[#707070]">
                  Verified client testimonials will be published here as engagements conclude. No
                  fictional quotes or unverified ratings are displayed.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIAL_PLACEHOLDERS.map((slot, index) => (
              <Reveal key={slot.id} delayMs={index * 60}>
                <div className="h-full border border-dashed border-[#D5D7DC] bg-[#F4F5F7]/50 p-7 md:p-8 flex flex-col">
                  <div className="flex items-center justify-between text-[12px] text-[#707070] mb-6">
                    <span>{slot.label}</span>
                    <span>Placeholder</span>
                  </div>
                  <blockquote className="text-[15px] leading-[1.7] text-[#171717]/80 mb-8 flex-1">
                    “{slot.prompt}”
                  </blockquote>
                  <div className="pt-5 border-t border-[#EAEAEA] text-[13px]">
                    <p className="font-medium text-[#171717]">{slot.attributionPlaceholder}</p>
                    <p className="text-[#707070] mt-0.5">{slot.engagementType}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: FAQ */}
      <section className="py-20 md:py-28 border-b border-[#EAEAEA] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="font-display text-[12px] font-semibold tracking-[0.16em] uppercase text-[#4568FF] mb-4">
                  Frequently Asked
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#171717] mb-4">
                  Clear answers before we begin.
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#707070] mb-7">
                  Have a specific question about scope, timelines, or international collaboration?
                </p>
                <LinkButton to="/contact" variant="secondary" size="sm">
                  Ask a Question
                </LinkButton>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delayMs={60}>
                <FaqAccordion items={FAQ_ITEMS} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CTA */}
      <section className="bg-[#141416] text-white relative overflow-hidden">
        {/* Subtle architectural blue accent planes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 w-[520px] h-[520px] border border-[#4568FF]/25 rotate-12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-16 w-[240px] h-[3px] bg-[#4568FF]"
        />
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-24 md:py-32 relative z-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-8 space-y-6">
                <div className="inline-flex items-center gap-3 text-[13px] font-medium text-white/75">
                  <AveniqSymbol tone="blue-accent" className="w-6 h-6" />
                  <span>AVENIQ DIGITAL</span>
                </div>
                <h2 className="font-display text-[clamp(2.4rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                  Let&apos;s create what&apos;s next.
                </h2>
                <p className="text-[17px] leading-[1.65] text-white/75 max-w-[50ch]">
                  Have an idea, a business or a project in mind? Reach out and talk directly with
                  our team—no chatbots, no automated scripts.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4">
                <LinkButton to="/contact" variant="primary" size="lg">
                  Start a Project
                  <ArrowRight className="w-4 h-4" />
                </LinkButton>
                <LinkButton to="/work" variant="outline-light" size="lg">
                  Explore Our Work
                </LinkButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
