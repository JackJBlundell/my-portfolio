import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import projectsData from '../data/projects.json';
import { AI_PROJECTS } from '../data/aiServices';

// Real products we have built AI into, each linking to its case study
const AiProjects: React.FC = () => (
  <div className="ai-projects-grid">
    {AI_PROJECTS.map((item) => {
      const project = projectsData.projects.find((p) => p.slug === item.slug);
      if (!project) return null;
      return (
        <Link key={item.slug} to={`/projects/${item.slug}`} className="ai-project-card">
          <img
            src={project.media.images[0]}
            alt={`${project.name}: ${project.description_short}`}
            width={1600}
            height={900}
            loading="lazy"
          />
          <div className="ai-project-body">
            <span className="ai-project-label">{item.label}</span>
            <h3>{project.name}</h3>
            <p>{item.text}</p>
            <span className="service-card-arrow">
              Read the case study <ArrowRight size={14} />
            </span>
          </div>
        </Link>
      );
    })}
  </div>
);

export default AiProjects;
