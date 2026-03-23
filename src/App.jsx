import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { StatsStrip, Summary, Skills, Experience, Education, Projects } from './components/Sections';
import ResumeModal from './components/ResumeModal';
import Footer from './components/Footer';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Navbar onResumeClick={() => setModalOpen(true)} />
      <Hero onResumeClick={() => setModalOpen(true)} />
      <StatsStrip />
      <Summary />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <Footer />
      <ResumeModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
