import React from 'react';
import { translations } from '../Translations';
import './Hero.css';
import myPhoto from '../assets/photo.jpg';

const Hero = ({ lang }) => {
  const content = translations[lang].hero;

  return (
    <section id="home" className="section hero">
      <div className="container hero-content">
        <img src={myPhoto} alt="ArielDev" className="hero-photo" />
        <h1>{content.greeting} <span className="highlight-name">{content.name}</span></h1>
        <p className="intro-text">{content.intro}</p>
        <div className="container button-content">
          <a href="#projects" className="view-projects">Projects</a>
          <a href="#resume" className="resume-button">Resume</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;