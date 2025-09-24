import React from 'react';
import { translations } from '../Translations';
import './Skills.css';

const Skills = ({ lang }) => {
  const content = translations[lang].skills;

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2>{content.title}</h2>
        <p className="subtitle">{content.subtitle}</p>
        <div className="skills-grid">
          {content.list.map((skill, index) => (
            <div key={index} className="skill-item">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;