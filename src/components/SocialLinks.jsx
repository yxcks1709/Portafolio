import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import './SocialLinks.css';

const SocialLinks = () => {
  return (
    <div className="social-links-container">
      <a href="https://linkedin.com/in/tu-perfil" target="_blank" rel="noopener noreferrer" className="social-link">
        <FaLinkedin /><span>LinkedIn</span>
      </a>
      <a href="https://github.com/tu-usuario" target="_blank" rel="noopener noreferrer" className="social-link">
        <FaGithub /><span>Github</span>
      </a>
      <a href="mailto:tu-correo@gmail.com" className="social-link">
        <FaEnvelope /><span>tu-correo@gmail.com</span>
      </a>
    </div>
  );
};

export default SocialLinks;