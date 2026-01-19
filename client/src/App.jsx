import React from 'react';
import DashboardLayout from './layouts/DashboardLayout';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  return (
    <DashboardLayout>
      <Hero />
      <Stats />
      <Skills />
      <Experience />
      <Projects />
      <Contact />

      <footer className="text-center text-gray-500 text-sm pb-8">
        <p>© {new Date().getFullYear()} Vedang Urade. Built with MERN Stack.</p>
      </footer>
    </DashboardLayout>
  );
}

export default App;
