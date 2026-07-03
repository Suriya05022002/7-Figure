'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-30 pointer-events-none"
        style={{background: 'radial-gradient(circle, #ffd9df 0%, transparent 60%)'}} />
      <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-25 pointer-events-none"
        style={{background: 'radial-gradient(circle, #f7ede2 0%, transparent 60%)'}} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="flex items-center gap-3 mb-8">
          <span className="dot-red" />
          <span className="eyebrow-muted">GR Networks · Premium Placement Program</span>
        </div>

        <h1 className="font-serif text-[64px] sm:text-[88px] lg:text-[128px] leading-[0.95] tracking-[-0.02em] text-[var(--p7-ink)] max-w-5xl">
          A career worthy of <em className="italic-accent">seven figures.</em>
        </h1>

        <p className="mt-10 max-w-2xl text-[17px] lg:text-[19px] leading-[1.65] text-[var(--p7-muted)]">
          Whether you&apos;re aiming for a lucrative company switch, seeking higher compensation, or making a complete transition into the IT industry, our intensive 1-month training equips you with the exact in-demand skills employers value.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-5">
          <a href="#apply" className="inline-flex items-center gap-2 gradient-cta text-white px-7 py-3.5 rounded-full text-[15px] font-medium">
            Claim Your Seat <ArrowRight size={16} />
          </a>
          <a href="#framework" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-medium border border-[var(--p7-line)] text-[var(--p7-ink)] bg-white hover:border-[var(--p7-ink)] transition-colors">
            See The Framework
          </a>
        </div>

        <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-4xl">
          {[
            { v: '100%', l: 'Placement Guarantee' },
            { v: '30-45', l: 'Days To Offer Letter' },
            { v: '10', l: 'Candidates / Month' },
          ].map((s, i) => (
            <div key={i} className="border-l-2 border-[var(--p7-accent)] pl-6">
              <div className="font-serif text-[56px] leading-none text-[var(--p7-ink)]">{s.v}</div>
              <div className="mt-3 eyebrow-muted">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="hidden lg:flex absolute right-10 bottom-0 flex-col items-center gap-3">
          <span className="eyebrow-muted" style={{writingMode: 'vertical-rl'}}>Scroll</span>
          <div className="w-[1px] h-12 bg-[var(--p7-line)] relative overflow-hidden">
            <span className="absolute left-1/2 -translate-x-1/2 top-0 scroll-dot" />
          </div>
        </div>
      </div>
    </section>
  );
}