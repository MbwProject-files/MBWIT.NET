import React from 'react';
import Header from '../Header';
import Footer from '../Footer';
import SecurityHero from './SecurityHero';
import WhatWeSecure from './WhatWeSecure';
import WhyChooseUs from './WhyChooseUs';
import SecurityProcess from './SecurityProcess';
import SecurityTools from './SecurityTools';
import Contact from './Contact.jsx';
import { Toaster } from '../ui/sonner';

const SecurityPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <SecurityHero />
        <WhatWeSecure />
        <WhyChooseUs />
        <SecurityProcess />
        <SecurityTools />
        <Contact/>
      </main>
      <Footer />
      <Toaster />
    </div>
  );
};

export default SecurityPage;
