import React from 'react';
import {Link, useParams} from 'react-router-dom';
import {ArrowLeft, ArrowRight, Check} from 'lucide-react';
import {getProjectBySlug, PROJECTS} from '../data/projects';
import {useDocumentMeta} from '../hooks/useDocumentMeta';
import {MediaFrame, SocialMediaArtwork} from '../components/MediaFrame';
import {LinkButton} from '../components/Button';
import {NotFoundPage} from './NotFoundPage';

export function ProjectDetailPage() {
  const {slug} = useParams<{slug: string}>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useDocumentMeta({
    title: project ? `${project.title} (Concept Project)` : 'Project Not Found',
    description: project ? project.shortDescription : 'Requested project page could not be located.',
  });

  if (!project) {
    return <NotFoundPage />;
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="pt-12 pb-14 md:pt-16 md:pb-20 border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#707070] hover:text-[#171717] transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Our Work
          </Link>

          <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-[13px] text-[#707070] mb-4">
            <span className="font-medium text-[#4568FF]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.conceptLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <h1 className="font-display text-[clamp(2.2rem,4.4vw,3.7rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#171717] max-w-4xl mb-6">
            {project.title}
          </h1>

          <p className="text-[17px] leading-[1.7] text-[#707070] max-w-[64ch]">
            {project.overview}
          </p>
        </div>
      </section>

      {/* Large Hero Showcase */}
      <section className="py-12 md:py-16 border-b border-[#EAEAEA] bg-[#F4F5F7]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="border border-[#EAEAEA] bg-white overflow-hidden">
            {project.visualType === 'graphic-campaign' ? (
              <div className="aspect-[16/9]">
                <SocialMediaArtwork className="w-full h-full" />
              </div>
            ) : (
              <MediaFrame
                src={project.imageSrc || ''}
                alt={project.imageAlt}
                aspectClass="aspect-[16/9]"
                loading="eager"
                fallbackLabel={project.title}
              />
            )}
          </div>
          <p className="mt-3 text-[12.5px] text-[#707070]">
            Visual showcase — {project.conceptLabel}.
          </p>
        </div>
      </section>

      {/* Narrative Details */}
      <section className="py-20 md:py-24 border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-8 space-y-12">
              <div className="space-y-3">
                <h2 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[#171717]">
                  Objective
                </h2>
                <p className="text-[15.5px] leading-[1.75] text-[#707070] max-w-[66ch]">
                  {project.objective}
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[#171717]">
                  Creative Direction
                </h2>
                <p className="text-[15.5px] leading-[1.75] text-[#707070] max-w-[66ch]">
                  {project.creativeDirection}
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[#171717]">
                  Solution
                </h2>
                <p className="text-[15.5px] leading-[1.75] text-[#707070] max-w-[66ch]">
                  {project.solution}
                </p>
              </div>

              <div className="border border-dashed border-[#D5D7DC] bg-[#F4F5F7]/70 p-7">
                <h2 className="font-display text-[14px] font-semibold uppercase tracking-[0.08em] text-[#171717] mb-2">
                  Results &amp; Disclosure
                </h2>
                <p className="text-[14.5px] leading-[1.65] text-[#707070]">
                  {project.resultsNote}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-8">
              <div className="border border-[#EAEAEA] p-7">
                <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.1em] text-[#171717] mb-5">
                  Scope &amp; Deliverables
                </h3>
                <ul className="space-y-3">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-[#171717]/90">
                      <Check className="w-4 h-4 text-[#4568FF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#EAEAEA] bg-[#F4F5F7] p-7 space-y-4">
                <h3 className="font-display text-[18px] font-semibold text-[#171717]">
                  Interested in a similar build?
                </h3>
                <p className="text-[14px] leading-relaxed text-[#707070]">
                  We tailor every engagement to your actual product, market, and audience.
                </p>
                <LinkButton to="/contact" variant="primary" size="md" className="w-full">
                  Discuss Your Project
                  <ArrowRight className="w-4 h-4" />
                </LinkButton>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Next Project */}
      <section className="py-14 bg-[#141416] text-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-[12.5px] text-white/60 mb-1">Next Concept Project</p>
            <p className="font-display text-[22px] font-semibold">{nextProject.title}</p>
          </div>
          <LinkButton to={`/work/${nextProject.slug}`} variant="outline-light" size="md">
            View Project
            <ArrowRight className="w-4 h-4" />
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
