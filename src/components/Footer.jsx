import React from 'react';
import { translations } from '../Translations';
import './Footer.css';

const Footer = ({ lang }) => {
  const content = translations[lang].footer;

  return (
    <footer className="footer">
      <div className="container">
        <p>{content.text}</p>
      </div>
    </footer>
  );
};

export default Footer;