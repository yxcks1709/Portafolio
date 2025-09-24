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
        <h1>{content.name}</h1>
        <p className="intro-text">{content.intro}</p>
        <a href="#contact" className="btn btn-primary">
          {translations[lang].hero.available}
        </a>
      </div>
    </section>
  );
};

export default Hero;