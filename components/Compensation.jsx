'use client';

import React from 'react';
import { tiers } from '@/lib/mock';

export default function Compensation() {
  return (
    <section className="section-pad">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="dot-red" />
              <span className="eyebrow-muted">Target Compensation Outcomes</span>
            </div>
            <h2 className="font-serif text-[44px] sm:text-[60px] lg:text-[76px] leading-[1.02] tracking-[-0.01em] text-[var(--p7-ink)]">
              The baseline,<br /><em className="italic-accent">not the ceiling.</em>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[17px] leading-[1.7] text-[var(--p7-muted)] lg:pt-12 max-w-lg">
            The tiers below reflect the realistic minimum potential of the Project 7 Figure track. Final packages are dynamically optimised against your skills, experience, interview execution, and communication.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <div key={i} className={`tier-card ${t.featured ? 'featured' : ''}`}>
              {t.featured && (
                <span className="absolute -top-3 right-6 bg-[var(--p7-accent)] text-white text-[10px] tracking-[0.25em] uppercase px-3 py-1.5 rounded-full font-medium">{t.badge}</span>
              )}
              <div className="eyebrow-muted mb-6">{t.years}</div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-serif text-[72px] leading-none text-[var(--p7-ink)]">₹{t.amount}</span>
                <span className="text-[var(--p7-accent)] font-medium tracking-[0.18em] text-xs">LPA</span>
              </div>
              <div className="font-serif italic text-[var(--p7-accent)] text-xl mb-5">{t.label}</div>
              <p className="text-[14px] leading-[1.65] text-[var(--p7-muted)]">{t.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center eyebrow-muted">
          Variables that move the number — Core Skills · Experience · Interview Execution · Communication
        </div>
      </div>
    </section>
  );
}