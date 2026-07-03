'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

const Logo = ({ size = 'md' }) => {
  const sizes = {
    md: { box: 48, seven: 30, title: 18, sub: 10 },
    lg: { box: 64, seven: 42, title: 24, sub: 11 },
  };
  const s = sizes[size];
  return (
    <a href="#top" className="flex items-center gap-3 select-none">
      <span
        className="logo-seven text-white"
        style={{
          width: s.box, height: s.box,
          background: 'var(--p7-dark)',
          borderRadius: 12, fontSize: s.seven, paddingBottom: 2,
        }}
      >7</span>
      <span className="flex flex-col leading-tight">
        <span className="font-serif tracking-wide" style={{fontSize: s.title, color: 'var(--p7-ink)', letterSpacing: '0.04em'}}>
          PROJECT <span className="logo-seven" style={{fontSize: s.title + 2, color: 'var(--p7-ink)'}}>7</span> FIGURE
        </span>
        <span style={{fontSize: s.sub, letterSpacing: '0.28em', color: 'var(--p7-muted)'}}>BY GR NETWORKS</span>
      </span>
    </a>
  );
};

export { Logo };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#outcomes', label: 'Outcomes' },
    { href: '#framework', label: 'Framework' },
    { href: '#eligibility', label: 'Eligibility' },
    { href: '#guarantee', label: 'Guarantee' },
    { href: '#apply', label: 'Apply' },
  ];

  return (
    <header id="top" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur-md bg-white/80 border-b border-[var(--p7-line)]' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
        <Logo size="md" />
        <nav className="hidden lg:flex items-center gap-9">
          {links.map(l => (<a key={l.href} href={l.href} className="nav-link">{l.label}</a>))}
        </nav>
        <a href="#apply" className="hidden lg:inline-flex items-center gap-2 gradient-cta text-white px-5 py-2.5 rounded-full text-sm font-medium">
          Apply Now <ArrowRight size={15} />
        </a>
        <button className="lg:hidden text-[var(--p7-ink)]" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-white border-t border-[var(--p7-line)] px-6 py-4 flex flex-col gap-4">
          {links.map(l => <a key={l.href} href={l.href} className="nav-link" onClick={() => setOpen(false)}>{l.label}</a>)}
          <a href="#apply" onClick={() => setOpen(false)} className="gradient-cta text-white px-5 py-2.5 rounded-full text-sm font-medium text-center">Apply Now</a>
        </div>
      )}
    </header>
  );
}
