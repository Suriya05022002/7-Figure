'use client';

import React from 'react';
import { Check, BadgeDollarSign } from 'lucide-react';
import { refundList } from '@/lib/mock';

export default function MoneyBack() {
  return (
    <section className="section-pad">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="soft-card p-10 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <BadgeDollarSign size={14} className="text-[var(--p7-accent)]" />
                <span className="eyebrow">Money-Back Policy</span>
              </div>
              <h3 className="font-serif text-[40px] sm:text-[52px] leading-[1.05] text-[var(--p7-ink)] mb-7">
                Skin in the game.<br /><em className="italic-accent">Both sides of the table.</em>
              </h3>
              <p className="text-[15.5px] leading-[1.7] text-[var(--p7-muted)] max-w-md">
                We are fully invested in your success, and we stand by our process completely. This promise is tailored strictly for dedicated professionals who complete the journey with us; it doesn&apos;t apply to voluntary or early exits for personal or financial reasons. Bring your commitment, and we will deliver your future!
              </p>
            </div>

            <div className="bg-[#faf5ee] rounded-2xl p-8 border border-[var(--p7-line)]">
              <div className="eyebrow-muted mb-6">Refund Eligibility Requires</div>
              <ul className="space-y-5">
                {refundList.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="tick-circle mt-0.5"><Check size={13} strokeWidth={3} /></span>
                    <span className="text-[15px] leading-[1.55] text-[var(--p7-ink)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}