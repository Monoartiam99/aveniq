import React, {useState} from 'react';
import {AveniqSymbol} from './AveniqLogo';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'sync' | 'auto';
  fallbackLabel?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
  fallbackLabel,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F4F5F7] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F4F5F7] to-[#EAEAEA]">
          <AveniqSymbol tone="blue-accent" className="w-10 h-10 mb-3 opacity-80" />
          <p className="text-xs text-[#707070] max-w-[220px]">
            {fallbackLabel || alt}
          </p>
        </div>
      )}
    </div>
  );
}

/**
 * Art-directed SVG composition for Performance Marketing (no fake numbers).
 * Depicts structured audience funnel tiers, testing branches, and optimization rhythm.
 */
export function PerformanceMarketingArtwork({
  className = '',
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#141416] flex items-center justify-center ${className}`}
      role="img"
      aria-label="Geometric diagram illustrating structured Facebook and Instagram advertising funnels and creative testing layers"
    >
      <svg
        viewBox="0 0 640 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="pm-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          </pattern>
          <linearGradient id="pm-beam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4568FF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#4568FF" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <rect width="640" height="420" fill="#141416" />
        <rect width="640" height="420" fill="url(#pm-grid)" />

        {/* Architectural glow plane */}
        <polygon points="80,80 560,120 480,340 160,300" fill="url(#pm-beam)" />

        {/* Three-stage campaign funnel geometry */}
        <g stroke="rgba(255,255,255,0.22)" strokeWidth="1">
          <rect x="76" y="106" width="488" height="48" fill="rgba(255,255,255,0.03)" />
          <rect x="136" y="182" width="368" height="48" fill="rgba(255,255,255,0.04)" />
          <rect x="196" y="258" width="248" height="48" fill="#4568FF" fillOpacity="0.18" stroke="#4568FF" />
        </g>

        {/* Precision connector lines */}
        <line x1="160" y1="154" x2="200" y2="182" stroke="rgba(255,255,255,0.2)" />
        <line x1="480" y1="154" x2="440" y2="182" stroke="rgba(255,255,255,0.2)" />
        <line x1="220" y1="230" x2="250" y2="258" stroke="#4568FF" strokeOpacity="0.6" />
        <line x1="420" y1="230" x2="390" y2="258" stroke="#4568FF" strokeOpacity="0.6" />

        {/* Minimal geometric stage markers */}
        <rect x="96" y="124" width="12" height="12" fill="rgba(255,255,255,0.65)" />
        <rect x="156" y="200" width="12" height="12" fill="rgba(255,255,255,0.85)" />
        <rect x="216" y="276" width="12" height="12" fill="#4568FF" />

        <text x="122" y="135" fill="rgba(255,255,255,0.78)" fontFamily="Space Grotesk, sans-serif" fontSize="13" letterSpacing="0.06em">
          PROSPECTING &amp; REACH
        </text>
        <text x="544" y="135" textAnchor="end" fill="rgba(255,255,255,0.45)" fontFamily="DM Sans, sans-serif" fontSize="12">
          Meta · Instagram · Facebook
        </text>

        <text x="182" y="211" fill="rgba(255,255,255,0.86)" fontFamily="Space Grotesk, sans-serif" fontSize="13" letterSpacing="0.06em">
          RETARGETING &amp; TESTING
        </text>
        <text x="484" y="211" textAnchor="end" fill="rgba(255,255,255,0.45)" fontFamily="DM Sans, sans-serif" fontSize="12">
          Creative Iteration
        </text>

        <text x="242" y="287" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontSize="13" letterSpacing="0.06em">
          QUALIFIED LEADS
        </text>
        {!compact && (
          <text x="320" y="352" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontFamily="DM Sans, sans-serif" fontSize="12">
            Campaign Architecture · Optimization Cycle · Reporting
          </text>
        )}

        {/* Outer accent crosshair ticks */}
        <line x1="48" y1="64" x2="64" y2="64" stroke="#4568FF" strokeWidth="1.5" />
        <line x1="48" y1="64" x2="48" y2="80" stroke="#4568FF" strokeWidth="1.5" />
        <line x1="592" y1="356" x2="576" y2="356" stroke="#4568FF" strokeWidth="1.5" />
        <line x1="592" y1="356" x2="592" y2="340" stroke="#4568FF" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

/**
 * Art-directed SVG composition for Social Media Management.
 * Depicts an editorial multi-channel publishing cadence across Instagram, Facebook, and LinkedIn.
 */
export function SocialMediaArtwork({className = ''}: {className?: string}) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#F4F5F7] flex items-center justify-center ${className}`}
      role="img"
      aria-label="Editorial modular calendar grid representing structured social media planning across Instagram, Facebook, and LinkedIn"
    >
      <svg
        viewBox="0 0 560 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="560" height="420" fill="#F4F5F7" />
        {/* Modular editorial grid frames */}
        <g transform="translate(56, 54)">
          <rect x="0" y="0" width="136" height="148" fill="#FFFFFF" stroke="#EAEAEA" />
          <rect x="16" y="16" width="104" height="72" fill="#171717" />
          <rect x="28" y="34" width="38" height="4" fill="#4568FF" />
          <rect x="28" y="46" width="76" height="3" fill="rgba(255,255,255,0.65)" />
          <rect x="28" y="55" width="54" height="3" fill="rgba(255,255,255,0.35)" />
          <text x="16" y="112" fill="#171717" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="600">
            Instagram
          </text>
          <text x="16" y="130" fill="#707070" fontFamily="DM Sans, sans-serif" fontSize="12">
            Reels · Carousels
          </text>

          <rect x="156" y="0" width="136" height="148" fill="#FFFFFF" stroke="#EAEAEA" />
          <rect x="172" y="16" width="104" height="72" fill="#4568FF" />
          <circle cx="204" cy="52" r="14" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <rect x="228" y="42" width="34" height="4" fill="#FFFFFF" />
          <rect x="228" y="52" width="24" height="3" fill="rgba(255,255,255,0.7)" />
          <text x="172" y="112" fill="#171717" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="600">
            LinkedIn
          </text>
          <text x="172" y="130" fill="#707070" fontFamily="DM Sans, sans-serif" fontSize="12">
            Thought Leadership
          </text>

          <rect x="312" y="0" width="136" height="148" fill="#FFFFFF" stroke="#EAEAEA" />
          <rect x="328" y="16" width="104" height="72" fill="#EAEAEA" />
          <path d="M328 88L364 48L392 70L432 32V88H328Z" fill="#171717" fillOpacity="0.14" />
          <rect x="342" y="28" width="28" height="3" fill="#171717" />
          <text x="328" y="112" fill="#171717" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="600">
            Facebook
          </text>
          <text x="328" y="130" fill="#707070" fontFamily="DM Sans, sans-serif" fontSize="12">
            Community · Updates
          </text>

          {/* Bottom publishing rhythm bar */}
          <rect x="0" y="172" width="448" height="140" fill="#FFFFFF" stroke="#EAEAEA" />
          <text x="20" y="202" fill="#171717" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="600" letterSpacing="0.04em">
            MONTHLY PUBLISHING RHYTHM
          </text>
          <g transform="translate(20, 224)">
            <rect x="0" y="0" width="72" height="12" fill="#171717" />
            <rect x="82" y="0" width="112" height="12" fill="#4568FF" />
            <rect x="204" y="0" width="84" height="12" fill="#EAEAEA" />
            <rect x="298" y="0" width="110" height="12" fill="#171717" fillOpacity="0.18" />

            <rect x="0" y="24" width="128" height="12" fill="#4568FF" fillOpacity="0.22" />
            <rect x="138" y="24" width="90" height="12" fill="#171717" />
            <rect x="238" y="24" width="170" height="12" fill="#EAEAEA" />

            <rect x="0" y="48" width="96" height="12" fill="#EAEAEA" />
            <rect x="106" y="48" width="142" height="12" fill="#4568FF" />
            <rect x="258" y="48" width="150" height="12" fill="#171717" fillOpacity="0.12" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Editorial architectural geometry used in Why Aveniq and About pages.
 */
export function AgencyGeometryArtwork({className = ''}: {className?: string}) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#F4F5F7] border border-[#EAEAEA] ${className}`}
      role="img"
      aria-label="Abstract architectural geometric diagram showing connected technology, creativity, and growth planes"
    >
      <svg
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="ag-grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#E2E4E8" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="600" height="600" fill="#F4F5F7" />
        <rect width="600" height="600" fill="url(#ag-grid)" />

        {/* Architectural concentric planes */}
        <circle cx="300" cy="300" r="190" stroke="#171717" strokeOpacity="0.12" strokeWidth="1" />
        <circle cx="300" cy="300" r="128" stroke="#4568FF" strokeOpacity="0.35" strokeWidth="1.2" />

        {/* Diagonal structural axis referencing the Aveniq monogram */}
        <line x1="120" y1="480" x2="300" y2="110" stroke="#171717" strokeWidth="1.5" />
        <line x1="480" y1="480" x2="300" y2="110" stroke="#171717" strokeWidth="1.5" />
        <rect x="195" y="348" width="210" height="24" fill="#4568FF" fillOpacity="0.9" />

        {/* Interlocking translucent frosted planes */}
        <rect x="220" y="170" width="160" height="160" fill="#FFFFFF" fillOpacity="0.72" stroke="#171717" strokeOpacity="0.12" />
        <rect x="282" y="232" width="36" height="36" fill="#171717" />
        <circle cx="300" cy="110" r="7" fill="#4568FF" />
        <circle cx="120" cy="480" r="5" fill="#171717" />
        <circle cx="480" cy="480" r="5" fill="#171717" />

        {/* Three minimal axis labels */}
        <text x="300" y="84" textAnchor="middle" fill="#171717" fontFamily="Space Grotesk, sans-serif" fontSize="13" letterSpacing="0.14em">
          TECHNOLOGY
        </text>
        <text x="120" y="514" textAnchor="middle" fill="#707070" fontFamily="Space Grotesk, sans-serif" fontSize="12" letterSpacing="0.12em">
          CREATIVITY
        </text>
        <text x="480" y="514" textAnchor="middle" fill="#707070" fontFamily="Space Grotesk, sans-serif" fontSize="12" letterSpacing="0.12em">
          GROWTH
        </text>
      </svg>
    </div>
  );
}
