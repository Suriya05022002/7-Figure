'use client';

import Navbar from './Navbar';
import Hero from './Hero';
import CompaniesMarquee from './CompaniesMarquee';
import Compensation from './Compensation';
import Framework from './Framework';
import Support from './Support';
import Eligibility from './Eligibility';
import GuaranteeBlock from './GuaranteeBlock';
import MoneyBack from './MoneyBack';
import ApplyForm from './ApplyForm';
import Footer from './Footer';

export default function Home() {
  return (
    <div className="min-h-screen" style={{background: 'var(--p7-bg)'}}>
      <Navbar />
      <Hero />
      <CompaniesMarquee />
      <Compensation />
      <Framework />
      <Support />
      <Eligibility />
      <GuaranteeBlock />
      <MoneyBack />
      <ApplyForm />
      <Footer />
    </div>
  );
}
