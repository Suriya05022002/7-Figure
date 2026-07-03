'use client';

import React from 'react';
import { eligibility } from '@/lib/mock';
import { GraduationCap, Briefcase, Target, RotateCcw, UserCheck, Languages, MapPin } from 'lucide-react';

const iconMap = { GraduationCap, Briefcase, Target, RotateCcw, UserCheck, Languages, MapPin };

export default function Eligibility() {
  return (
    <section id="eligibility" className="section-pad" style={{background: 'linear-gradient(180deg, var(--p7-bg) 0%, #f7efe6 100%)'}}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="dot-red" />
              <span className="eyebrow-muted">Eligibility Criteria</span>
            </div>
            <h2 className="font-serif text-[42px] sm:text-[58px] lg:text-[72px] leading-[1.02] tracking-[-0.01em] text-[var(--p7-ink)]">
              Selective by design,<br /><em className="italic-accent">not by snobbery.</em>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[17px] leading-[1.7] text-[var(--p7-muted)] lg:pt-12 max-w-lg">
            We extend Project 7 Figure to professionals who meet a clear, human standard. Career gaps do not disqualify you. Commitment does.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {eligibility.map((e, i) => {
            const Icon = iconMap[e.icon];
            return (
              <div key={i} className="soft-card p-7 flex gap-5">
                <div className="w-11 h-11 rounded-full bg-[var(--p7-accent-soft)] text-[var(--p7-accent)] flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-[20px] text-[var(--p7-ink)] mb-1.5">{e.t}</h3>
                  <p className="text-[14px] leading-[1.6] text-[var(--p7-muted)]">{e.d}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}