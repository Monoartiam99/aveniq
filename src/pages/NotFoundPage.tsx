import React from 'react';
import {ArrowLeft} from 'lucide-react';
import {useDocumentMeta} from '../hooks/useDocumentMeta';
import {LinkButton} from '../components/Button';
import {AveniqSymbol} from '../components/AveniqLogo';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The page you requested could not be found on Aveniq Digital.',
  });

  return (
    <section className="py-28 md:py-36 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col items-start">
        <AveniqSymbol tone="blue-accent" className="w-10 h-10 mb-8" />
        <p className="font-display text-[13px] font-semibold text-[#4568FF] tabular-nums mb-3">
          404 · Not Found
        </p>
        <h1 className="font-display text-[clamp(2.2rem,4.2vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#171717] mb-4 max-w-xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="text-[16px] leading-[1.65] text-[#707070] mb-8 max-w-[46ch]">
          The link may be outdated or mistyped. Head back to the homepage to explore our services
          and concept work.
        </p>
        <LinkButton to="/" variant="primary" size="md">
          <ArrowLeft className="w-4 h-4" />
          Return Home
        </LinkButton>
      </div>
    </section>
  );
}
