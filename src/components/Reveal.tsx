import React from 'react';
import {useReveal} from '../hooks/useReveal';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({children, className = '', delayMs = 0}: RevealProps) {
  const {ref, isVisible} = useReveal(0.08);

  return (
    <div
      ref={ref}
      className={`reveal-item ${isVisible ? 'is-visible' : ''} ${className}`}
      style={delayMs ? {transitionDelay: `${delayMs}ms`} : undefined}
    >
      {children}
    </div>
  );
}
