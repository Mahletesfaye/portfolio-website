import React from 'react';

import Header from './components/Header/Header.jsx';
import HomeSection from './components/Home-section/Home-section.jsx';
import AboutSection from './components/About-section/About.jsx';
import Services from './components/Services/Services.jsx';
import Skills from './components/Skills/Skills.jsx';
import Portfolio from './components/Portfolio/Portfolio.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';
import ThemeToggle from './components/ThemeToggle/ThemeToggle.jsx'

function App() {
  return (
    <div>
      <Header />
      <ThemeToggle />
      <HomeSection />
      <AboutSection />
      <Services />
      <Skills />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;