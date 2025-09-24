import React from 'react';
import { translations } from '../Translations';
import './About.css';

const About = ({ lang }) => {
  const content = translations[lang].about;

  return (
    <section id="about" className="section about-section">
      <div className="container about-content">
        <h2 className="about-title">
          {content.title}
        </h2>
        <p className="about-description">
          {content.description}
        </p>
      </div>
    </section>
  );
};

export default About;