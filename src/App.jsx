import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Languages from './components/Languages';
import Projects from './components/Projects';
import About from './components/About';
import SocialLinks from './components/SocialLinks';
import Footer from './components/Footer';
import './App.css';

const App = () => {
  const [lang, setLang] = useState('es');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('lang');
    const savedMode = localStorage.getItem('isDarkMode');

    if (savedLang) {
      setLang(savedLang);
    }

    if (savedMode === 'true') {
      setIsDarkMode(true);
      document.body.classList.add('dark-mode');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('isDarkMode', isDarkMode);
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  return (
    <div className="app-container">
      <Header lang={lang} setLang={setLang} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <main>
        <Hero lang={lang} />
        <About lang={lang} />
        <Skills lang={lang} />
        <Languages lang={lang} />
        <Projects lang={lang} />
        <SocialLinks />
      </main>
      <Footer lang={lang} />
    </div>
  );
};

export default App;