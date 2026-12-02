import React from 'react';

export default function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Base Deep Navy / Black Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950" />

      {/* Subtle Engineering Grid */}
      <div className="bg-neural-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />

      {/* Ambient Accent Orbs */}
      <div className="animate-pulse-slow absolute -top-32 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-accent-blue/15 blur-[130px]" />
      <div className="animate-pulse-slow absolute top-1/3 right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-accent-purple/15 blur-[140px]" />
      <div className="animate-pulse-slow absolute bottom-[-8rem] left-1/3 h-[24rem] w-[24rem] rounded-full bg-accent-cyan/10 blur-[130px]" />
    </div>
  );
}
