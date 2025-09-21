import React from 'react';
import { FaTools, FaRocket } from 'react-icons/fa';

const About = () => {
  return (
    <div className="page-content">
      <h1>About Us</h1>
      <p>
        Learn more about our React Sidebar Navigation implementation and the technology behind it.
      </p>
      <div className="about-section">
        <h2><FaTools style={{marginRight: '8px'}} />Technologies Used</h2>
        <ul>
          <li><strong>React 18:</strong> Modern React with functional components</li>
          <li><strong>React Hooks:</strong> useState for state management</li>
          <li><strong>CSS3:</strong> Animations and transitions</li>
          <li><strong>Vite:</strong> Fast development build tool</li>
        </ul>
      </div>
      <div className="about-section">
        <h2><FaRocket style={{marginRight: '8px'}} />Features</h2>
        <ul>
          <li>Responsive design that works on all devices</li>
          <li>Smooth animations and transitions</li>
          <li>Accessible navigation with proper ARIA labels</li>
          <li>Clean and modern UI design</li>
        </ul>
      </div>
    </div>
  );
};

export default About;