import React, { useState, useEffect } from 'react';
import { translations } from '../Translations';
import './Header.css';

const Header = ({ lang, setLang, isDarkMode, setIsDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-container">
        {isScrolled ? (
          // Minimal header content (scrolled state)
          <>
            <nav className="header-nav">
              <a href="./Projects.jsx">{translations[lang].projects.title}</a>
              <a href="./E">{translations[lang].education.title}</a>
              <a href="#about">{translations[lang].about.title}</a>
              <a href="#contact">{translations[lang].hero.contact}</a>
            </nav>
            <div className="controls">
              <select className="lang-selector" value={lang} onChange={(e) => setLang(e.target.value)}>
                <option value="es">ES</option>
                <option value="en">EN</option>
                <option value="ko">KO</option>
              </select>
            </div>
          </>
        ) : (
          // Full header content (initial state)
          <>
            <nav className="header-nav">
              <a href="#projects">{translations[lang].projects.title}</a>
              <a href="#education">{translations[lang].education.title}</a>
              <a href="#about">{translations[lang].about.title}</a>
              <a href="#contact">{translations[lang].hero.contact}</a>
            </nav>
            <div className="controls">
              <select className="lang-selector" value={lang} onChange={(e) => setLang(e.target.value)}>
                <option value="es">ES</option>
                <option value="en">EN</option>
                <option value="ko">KO</option>
              </select>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;