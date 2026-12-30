import React from 'react';

export type LogoVariant = 'horizontal' | 'stacked' | 'symbol';
export type LogoTone = 'blue-accent' | 'black' | 'white';

interface AveniqLogoProps {
  variant?: LogoVariant;
  tone?: LogoTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Original minimalist geometric A monogram for AVENIQ DIGITAL.
 * Constructed from two precision-angled structural bars creating an abstract "A"
 * with a negative-space diagonal cut and a forward-leaning horizon bar representing
 * connection, innovation, and forward momentum.
 */
export function AveniqSymbol({
  tone = 'blue-accent',
  className = 'w-8 h-8',
}: {
  tone?: LogoTone;
  className?: string;
}) {
  const primaryColor = tone === 'white' ? '#FFFFFF' : '#171717';
  const accentColor =
    tone === 'blue-accent' ? '#4568FF' : tone === 'white' ? '#FFFFFF' : '#171717';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left ascending precision leg */}
      <path d="M20 4L6 36H13.6L20 20.8V4Z" fill={primaryColor} />
      {/* Right ascending leg with clean negative-space notch */}
      <path d="M20 4L34 36H26.4L20 20.8V4Z" fill={primaryColor} fillOpacity={tone === 'blue-accent' ? 0.92 : 1} />
      {/* Forward-momentum crossbar cut */}
      <path d="M13.2 26.5H28.8L31.4 31.5H10.6L13.2 26.5Z" fill={accentColor} />
      {/* Precision apex bridge point */}
      {tone === 'blue-accent' && <rect x="18.2" y="13.5" width="3.6" height="3.6" fill={accentColor} />}
    </svg>
  );
}

export function AveniqLogo({
  variant = 'horizontal',
  tone = 'blue-accent',
  size = 'md',
  className = '',
}: AveniqLogoProps) {
  const wordmarkColor = tone === 'white' ? 'text-white' : 'text-[#171717]';
  const submarkColor =
    tone === 'blue-accent'
      ? 'text-[#707070]'
      : tone === 'white'
        ? 'text-white/75'
        : 'text-[#171717]/75';

  const symbolSize =
    size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-10 h-10' : 'w-7 h-7';
  const titleSize =
    size === 'sm'
      ? 'text-[15px] tracking-[0.12em]'
      : size === 'lg'
        ? 'text-2xl tracking-[0.14em]'
        : 'text-[17px] tracking-[0.12em]';
  const subSize =
    size === 'sm'
      ? 'text-[9px] tracking-[0.28em]'
      : size === 'lg'
        ? 'text-[11px] tracking-[0.32em]'
        : 'text-[9.5px] tracking-[0.28em]';

  if (variant === 'symbol') {
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
        <AveniqSymbol tone={tone} className={symbolSize} />
        <span className="sr-only">AVENIQ DIGITAL</span>
      </span>
    );
  }

  if (variant === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center gap-2 shrink-0 ${className}`}>
        <AveniqSymbol tone={tone} className={size === 'lg' ? 'w-12 h-12' : 'w-9 h-9'} />
        <span className="flex flex-col items-center leading-none">
          <span className={`font-display font-bold uppercase ${titleSize} ${wordmarkColor}`}>
            AVENIQ
          </span>
          <span className={`font-sans font-medium uppercase mt-1 ${subSize} ${submarkColor}`}>
            DIGITAL
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap ${className}`}>
      <AveniqSymbol tone={tone} className={symbolSize} />
      <span className="flex items-baseline gap-1.5 leading-none">
        <span className={`font-display font-bold uppercase ${titleSize} ${wordmarkColor}`}>
          AVENIQ
        </span>
        <span className={`font-sans font-medium uppercase ${subSize} ${submarkColor}`}>
          DIGITAL
        </span>
      </span>
    </span>
  );
}
