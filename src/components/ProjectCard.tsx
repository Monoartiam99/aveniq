import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {ProjectItem} from '../data/projects';
import {MediaFrame, SocialMediaArtwork} from './MediaFrame';

interface ProjectCardProps {
  project: ProjectItem;
  aspectClass?: string;
}

export function ProjectCard({
  project,
  aspectClass = 'aspect-[16/10]',
}: ProjectCardProps) {
  return (
    <article className="group flex flex-col h-full">
      <Link
        to={`/work/${project.slug}`}
        className="block overflow-hidden border border-[#EAEAEA] bg-[#F4F5F7] mb-5"
      >
        {project.visualType === 'graphic-campaign' ? (
          <div className={`relative overflow-hidden ${aspectClass}`}>
            <SocialMediaArtwork className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" />
          </div>
        ) : (
          <MediaFrame
            src={project.imageSrc || ''}
            alt={project.imageAlt}
            aspectClass={aspectClass}
            imgClassName="group-hover:scale-[1.03]"
            fallbackLabel={project.title}
          />
        )}
      </Link>

      {/* Clean unboxed metadata row */}
      <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-[12.5px] text-[#707070] mb-2">
        <span className="font-medium text-[#4568FF]">{project.category}</span>
        <span aria-hidden="true">·</span>
        <span>Concept Project</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">{project.year}</span>
      </div>

      <h3 className="font-display text-[21px] md:text-[23px] font-semibold tracking-[-0.02em] text-[#171717] mb-2 leading-snug">
        <Link
          to={`/work/${project.slug}`}
          className="hover:text-[#4568FF] transition-colors"
        >
          {project.title}
        </Link>
      </h3>

      <p className="text-[14.5px] leading-[1.65] text-[#707070] mb-5 max-w-[56ch]">
        {project.shortDescription}
      </p>

      <div className="mt-auto">
        <Link
          to={`/work/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#171717] group-hover:text-[#4568FF] transition-colors"
        >
          View Project
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
