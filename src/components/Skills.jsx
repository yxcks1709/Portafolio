import React from 'react';
import { translations } from '../Translations';
import './Skills.css';
import * as SiIcons from 'react-icons/si';
import * as DiIcons from 'react-icons/di';
import * as FaIcons from 'react-icons/fa';

const getIconComponent = (iconName) => {
  return SiIcons[iconName] || DiIcons[iconName] || FaIcons[iconName];
};

const Skills = ({ lang }) => {
  const content = translations[lang].skills;
  const allSkills = [...content.list, ...content.tools];
  const firstRowSkills = allSkills.slice(0, 5);
  const secondRowSkills = allSkills.slice(5, 9);
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h1 className="skills-title">{content.title}</h1>
        <h2 className="skills-subtitle">{content.subtitle}</h2>
        <div className="skills-row">
          {firstRowSkills.map((skill, index) => {
            const IconComponent = getIconComponent(skill.icon);
            return (
              <div
                key={index}
                className="skill-item"
                style={{ backgroundColor: skill.color }}
              >
                {IconComponent && <IconComponent className="skill-icon" />}
              </div>
            );
          })}
        </div>
        <div className="skills-row">
          {secondRowSkills.map((skill, index) => {
            const IconComponent = getIconComponent(skill.icon);
            return (
              <div
                key={index}
                className="skill-item"
                style={{ backgroundColor: skill.color }}
              >
                {IconComponent && <IconComponent className="skill-icon" />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;