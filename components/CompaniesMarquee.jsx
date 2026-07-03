'use client';

import React from 'react';
import { companies } from '@/lib/mock';

export default function CompaniesMarquee() {
  const rowA = companies.slice(0, 9);
  const rowB = companies.slice(9, 18);
  const rowC = companies.slice(18);

  const Row = ({ items, dir = 'left', dur = 48 }) => (
    <div className="marquee-mask overflow-hidden">
      <div className="marquee-track" style={{ animationDirection: dir === 'right' ? 'reverse' : 'normal', animationDuration: `${dur}s` }}>
        {[...items, ...items].map((c, i) => (
          <div key={i} className="brand-pill">{c}</div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="outcomes" className="section-pad relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-14">
        <div className="flex items-center gap-3 mb-5">
          <span className="dot-red" />
          <span className="eyebrow-muted">Trusted Outcomes</span>
        </div>
        <h2 className="font-serif text-[42px] sm:text-[58px] lg:text-[72px] leading-[1.02] tracking-[-0.01em] max-w-4xl text-[var(--p7-ink)]">
          Our candidates work at the world&apos;s <em className="italic-accent">top MNCs</em>
        </h2>
      </div>
      <div className="space-y-5">
        <Row items={rowA} dir="left" dur={42} />
        <Row items={rowB} dir="right" dur={56} />
        <Row items={rowC} dir="left" dur={50} />
      </div>
    </section>
  );
}