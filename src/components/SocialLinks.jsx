import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import './SocialLinks.css';

const SocialLinks = () => {
  return (
    <div className="social-links-container">
      <a href="https://github.com/yxcks1709" target="_blank" rel="noopener noreferrer" className="social-link">
        <FaGithub /><span>Github</span>
      </a>
      <a href="mailto:arielm920@gmail.com" className="social-link">
        <FaEnvelope /><span>arielm920@gmail.com</span>
      </a>
    </div>
  );
};

export default SocialLinks;