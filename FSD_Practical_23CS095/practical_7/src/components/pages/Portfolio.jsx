import React from 'react';
import { FaShoppingCart, FaClipboardList, FaCloudSun, FaUsers } from 'react-icons/fa';

const Portfolio = () => {
  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'Full-stack e-commerce solution with React and Node.js',
      image: FaShoppingCart,
      tech: ['React', 'Node.js', 'MongoDB']
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management with real-time updates',
      image: FaClipboardList,
      tech: ['React', 'Firebase', 'Material-UI']
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather data visualization dashboard',
      image: FaCloudSun,
      tech: ['React', 'Chart.js', 'OpenWeather API']
    },
    {
      title: 'Social Media App',
      description: 'Social networking platform with posts and messaging',
      image: FaUsers,
      tech: ['React Native', 'GraphQL', 'PostgreSQL']
    }
  ];

  return (
    <div className="page-content">
      <h1>Portfolio</h1>
      <p>
        Check out some of our recent projects and see what we can build together.
      </p>
      <div className="portfolio-grid">
        {projects.map((project, index) => {
          const IconComponent = project.image;
          return (
            <div key={`project-${project.title}`} className="portfolio-card">
              <div className="project-image">
                <IconComponent style={{fontSize: '3rem', color: '#667eea'}} />
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-stack">
                  {project.tech.map((tech, techIndex) => (
                    <span key={`tech-${tech}-${techIndex}`} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <button className="project-btn">View Project</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Portfolio;