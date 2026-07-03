'use client';

import React from 'react';
import { support } from '@/lib/mock';
import { Rocket, Briefcase, MessageSquare, ShieldCheck, TrendingUp, Users } from 'lucide-react';

const iconMap = { Rocket, Briefcase, MessageSquare, ShieldCheck, TrendingUp, Users };

export default function Support() {
  return (
    <section className="section-pad">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="dot-red" />
              <span className="eyebrow-muted">What You Get</span>
            </div>
            <h2 className="font-serif text-[42px] sm:text-[58px] lg:text-[72px] leading-[1.02] tracking-[-0.01em] text-[var(--p7-ink)]">
              Comprehensive career <em className="italic-accent">support</em>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[17px] leading-[1.7] text-[var(--p7-muted)] lg:pt-10 max-w-lg">
            Turn challenging technical rounds into guaranteed job offers through personalised, real-time coaching across every dimension of the placement journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 border border-[var(--p7-line)] rounded-2xl overflow-hidden bg-white">
          {support.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <div key={i} className="p-8 lg:p-10 border-b border-r border-[var(--p7-line)] last:border-r-0 hover:bg-[#fff8f4] transition-colors">
                <div className="w-12 h-12 rounded-full bg-[var(--p7-accent-soft)] text-[var(--p7-accent)] flex items-center justify-center mb-6">
                  <Icon size={20} />
                </div>
                <h3 className="font-serif text-[22px] leading-tight text-[var(--p7-ink)] mb-3">{s.t}</h3>
                <p className="text-[14px] leading-[1.65] text-[var(--p7-muted)]">{s.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}