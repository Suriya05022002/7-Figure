'use client';

import React from 'react';
import { framework } from '@/lib/mock';
import { Compass, Cpu, Mic, Sparkles, Trophy } from 'lucide-react';

const iconMap = { Compass, Cpu, Mic, Sparkles, Trophy };

export default function Framework() {
  return (
    <section id="framework" className="dark-section section-pad relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-6">
          <h2 className="eyebrow inline-block" style={{fontSize: '14px', color: 'var(--p7-accent)', letterSpacing: '0.36em'}}>
            A FIVE-STEP TRANSFORMATION
          </h2>
        </div>
        <p className="max-w-2xl mx-auto text-center text-[15px] lg:text-[17px] leading-[1.7] text-[#bdb3a6]">
          Engineered with the precision of a fine timepiece. Every step builds on the last — no shortcuts, no fluff.
        </p>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {framework.map((f, i) => {
            const Icon = iconMap[f.icon];
            return (
              <div key={i} className="framework-card">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="block w-2 h-2 rounded-full bg-[var(--p7-accent)] shadow-[0_0_20px_rgba(200,16,46,0.9)]" />
                </div>
                <div className="flex items-start justify-between mb-8">
                  <span className="framework-num">{f.n}</span>
                  <span className="w-10 h-10 rounded-full bg-white border border-[#e4d9c5] flex items-center justify-center text-[var(--p7-accent)]">
                    <Icon size={18} />
                  </span>
                </div>
                <h3 className="font-serif text-[22px] leading-tight text-[var(--p7-ink)] mb-3">{f.t}</h3>
                <p className="text-[13.5px] leading-[1.6] text-[#5f574f]">{f.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
