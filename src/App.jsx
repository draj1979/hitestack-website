import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Capabilities from './components/Capabilities';
import HowItWorks from './components/HowItWorks';
import UseCases from './components/UseCases';
import WhyHireStack from './components/WhyHireStack';
import Trust from './components/Trust';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[--bg-dark] text-white overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Capabilities />
        <HowItWorks />
        <UseCases />
        <WhyHireStack />
        <Trust />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
