'use client';

import { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const fields = [
  { name: 'fullName', label: 'Full Name' },
  { name: 'contact', label: 'Contact Number' },
  { name: 'email', label: 'Email ID', type: 'email' },
  { name: 'degree', label: 'Degree & Graduation Year' },
  { name: 'company', label: 'Current Company' },
  { name: 'ctc', label: 'Current CTC (Fixed + Variable)' },
  { name: 'role', label: 'Current Role / Domain' },
  { name: 'experience', label: 'Total Experience' },
  { name: 'notice', label: 'Notice Period' },
  { name: 'gap', label: 'Career Gap Details (if applicable)' },
];

export default function ApplyForm() {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      try {
        const stored = JSON.parse(localStorage.getItem('p7f_applications') || '[]');
        stored.push({ ...form, submittedAt: new Date().toISOString() });
        localStorage.setItem('p7f_applications', JSON.stringify(stored));
      } catch (e) { /* noop */ }
      toast({ title: 'Application Received', description: 'Our admissions team will reach out shortly.' });
      setForm({});
      setLoading(false);
    }, 700);
  };

  return (
    <section id="apply" className="section-pad" style={{background: 'linear-gradient(180deg, #f7efe6 0%, var(--p7-bg) 100%)'}}>
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="dot-red" />
            <span className="eyebrow-muted">Apply for Project 7 Figure</span>
          </div>
          <h2 className="font-serif text-[44px] sm:text-[60px] lg:text-[76px] leading-[1.02] tracking-[-0.01em] text-[var(--p7-ink)]">
            Step into the <em className="italic-accent">next chapter.</em>
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-[16px] leading-[1.65] text-[var(--p7-muted)]">
            Applications are reviewed selectively. Only candidates who meet the eligibility criteria and demonstrate genuine commitment will be contacted.
          </p>
        </div>

        <form onSubmit={onSubmit} className="bg-white border border-[var(--p7-line)] rounded-3xl p-8 lg:p-12 shadow-[0_30px_60px_-40px_rgba(20,17,15,0.25)]">
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
            {fields.map((f) => (
              <div key={f.name}>
                <label className="eyebrow-muted block mb-2">{f.label}</label>
                <input
                  type={f.type || 'text'}
                  name={f.name}
                  value={form[f.name] || ''}
                  onChange={onChange}
                  className="input-field"
                  required={['fullName','contact','email'].includes(f.name)}
                  placeholder=" "
                />
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-[var(--p7-line)]">
            <a href="mailto:the7figure.careers@gmail.com" className="flex items-center gap-2 text-[14px] text-[var(--p7-ink)] hover:text-[var(--p7-accent)] transition-colors">
              <Mail size={15} /> the7figure.careers@gmail.com
            </a>
            <button type="submit" disabled={loading} className="inline-flex items-center gap-2 gradient-cta text-white px-8 py-3.5 rounded-full text-[15px] font-medium disabled:opacity-70">
              {loading ? 'Submitting…' : 'Submit Application'} <ArrowRight size={16} />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
