import React, {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {PROJECTS, PROJECT_CATEGORIES, ProjectCategory} from '../data/projects';
import {useDocumentMeta} from '../hooks/useDocumentMeta';
import {ProjectCard} from '../components/ProjectCard';
import {LinkButton} from '../components/Button';
import {Reveal} from '../components/Reveal';

export function WorkPage() {
  useDocumentMeta({
    title: 'Our Work',
    description:
      'Explore editorial concept projects across websites, mobile applications, AI advertising, social media systems, and creative production.',
  });

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#EAEAEA] py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-display text-[12px] font-semibold tracking-[0.18em] uppercase text-[#4568FF] mb-4">
                Our Work
              </p>
              <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#171717]">
                Good ideas deserve exceptional execution.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[15px] leading-[1.7] text-[#707070]">
                All entries currently presented here are fictional concept demonstrations created
                to illustrate visual craft, structure, and capability. No real clients or
                unverified outcomes are implied.
              </p>
            </div>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter portfolio projects"
            className="mt-12 flex items-center gap-2 overflow-x-auto border-b border-[#EAEAEA]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-3 text-[13.5px] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer min-h-[42px] inline-flex items-center gap-1.5 ${
                    active
                      ? 'border-[#4568FF] text-[#171717]'
                      : 'border-transparent text-[#707070] hover:text-[#171717]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="text-[12px] text-[#707070] tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Portfolio Grid */}
      <section className="py-16 md:py-24 border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16">
            {filtered.map((project, index) => {
              const isWide = activeCategory === 'All' && project.featuredSpan === 'wide';
              return (
                <Reveal
                  key={project.id}
                  delayMs={index * 50}
                  className={isWide ? 'md:col-span-7' : activeCategory === 'All' ? 'md:col-span-5' : 'md:col-span-6'}
                >
                  <ProjectCard
                    project={project}
                    aspectClass={isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                  />
                </Reveal>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center border border-[#EAEAEA] bg-[#F4F5F7]">
              <p className="text-[15px] text-[#707070]">
                No concept projects match this category right now.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-[#F4F5F7]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-[28px] md:text-[34px] font-bold tracking-[-0.025em] text-[#171717]">
              Have a project ready to stand out?
            </h2>
            <p className="text-[15.5px] text-[#707070]">
              Share your brief and let&apos;s design something tailored to your real business goals.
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
