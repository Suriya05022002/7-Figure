'use client';

import React from 'react';
import { Logo } from './Navbar';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--p7-line)] py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <Logo size="md" />
        <div className="text-[12px] text-[var(--p7-muted)]">
          © {new Date().getFullYear()} Project 7 Figure by GR Networks. Crafted with intention.
        </div>
      </div>
    </footer>
  );
}