import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SoundComparison } from './components/SoundComparison';
import { Services } from './components/Services';
import { WorkflowProcess } from './components/WorkflowProcess';
import { Portfolio } from './components/Portfolio';
import { StudioAndTeam } from './components/StudioAndTeam';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SoundComparison />
        <Services />
        <WorkflowProcess />
        <Portfolio />
        <StudioAndTeam />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;
