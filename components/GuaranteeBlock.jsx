'use client';

import React from 'react';
import { Users, ShieldCheck } from 'lucide-react';

export default function GuaranteeBlock() {
  return (
    <section id="guarantee" className="section-pad">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-6">
        <div className="soft-card p-10 lg:p-12 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-6">
            <Users size={14} className="text-[var(--p7-accent)]" />
            <span className="eyebrow-muted">Limited Intake</span>
          </div>
          <h3 className="font-serif text-[40px] sm:text-[52px] leading-[1.05] text-[var(--p7-ink)] mb-6">
            Only <em className="italic-accent">10 seats</em><br />per month.
          </h3>
          <p className="text-[15px] leading-[1.65] text-[var(--p7-muted)] max-w-md mb-10">
            We work with a maximum of ten candidates each cohort to preserve personalised attention and ensure outcomes worthy of the Project 7 Figure name. Our focus is quality, commitment and career transformation — never volume.
          </p>
          <div className="flex items-center gap-5">
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => <span key={i} className="seat-dot border-2 border-white" />)}
            </div>
            <span className="eyebrow-muted max-w-[140px] leading-[1.6]">Seats filling for next cohort</span>
          </div>
        </div>

        <div className="guarantee-card relative overflow-hidden">
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheck size={14} className="text-[var(--p7-accent)]" />
            <span className="eyebrow-muted">Post-Placement Policy</span>
          </div>
          <h3 className="font-serif text-[40px] sm:text-[52px] leading-[1.05] text-[var(--p7-ink)] mb-6">
            100% Placement<br /><em className="italic-accent">Guaranteed.</em>
          </h3>
          <p className="text-[15px] leading-[1.65] text-[var(--p7-muted)] max-w-md mb-10">
            We guarantee placement exclusively in top MNCs — never random startups. While we secure the opportunity, your long-term success depends on your on-the-job performance and adherence to employer expectations.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { v: 'Top', l: 'MNCs Only' },
              { v: '30-45', l: 'Days To Offer' },
              { v: '1:1', l: 'Mentorship' },
            ].map((s, i) => (
              <div key={i} className="bg-white/70 backdrop-blur rounded-xl px-4 py-4 border border-white">
                <div className="font-serif text-[26px] text-[var(--p7-ink)] leading-none">{s.v}</div>
                <div className="mt-2 eyebrow-muted text-[10px]">{s.l}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[12px] text-[var(--p7-muted)] italic">* Additional job support can be availed separately, if required.</p>
        </div>
      </div>
    </section>
  );
}