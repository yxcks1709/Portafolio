import React from 'react';
import { translations } from '../Translations';
import './Projects.css';

const Projects = ({ lang }) => {
  const content = translations[lang].projects;
  const projects = [
    {
      title: content.project1.title,
      description: content.project1.description,
      image: 'https://via.placeholder.com/400x250.png?text=Proyecto+1', // Reemplaza con tus imágenes
      link: '#', // Enlace al proyecto
    },
    {
      title: content.project2.title,
      description: content.project2.description,
      image: 'https://via.placeholder.com/400x250.png?text=Proyecto+2', // Reemplaza con tus imágenes
      link: '#',
    },
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2>{content.title}</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <img src={project.image} alt={project.title} className="project-image" />
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.link} className="project-link">Ver Proyecto</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;