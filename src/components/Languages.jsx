import React from 'react';
import { translations } from '../Translations';
import './Languages.css';

const Languages = ({ lang }) => {
  const content = translations[lang].languages;

  return (
    <section id="languages" className="section languages-section">
      <div className="container">
        <h2>{content.title}</h2>
        <p className="subtitle">{content.subtitle}</p>
        <div className="languages-list">
          {content.list.map((item, index) => (
            <div key={index} className="language-item">
              <span className="language-name">{item.lang}</span>
              <span className="language-level">{item.level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Languages;