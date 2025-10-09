import React from 'react';
import { FaGlobe, FaPalette, FaMobileAlt, FaLightbulb } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom web applications built with React and modern technologies',
      icon: FaGlobe
    },
    {
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive user interfaces that enhance user experience',
      icon: FaPalette
    },
    {
      title: 'Mobile Apps',
      description: 'Cross-platform mobile applications using React Native',
      icon: FaMobileAlt
    },
    {
      title: 'Consulting',
      description: 'Technical consulting and architecture planning for your projects',
      icon: FaLightbulb
    }
  ];

  return (
    <div className="page-content">
      <h1>Our Services</h1>
      <p>
        We offer a wide range of development services to help bring your ideas to life.
      </p>
      <div className="services-grid">
        {services.map((service, index) => {
          const IconComponent = service.icon;
          return (
            <div key={`service-${index}`} className="service-card">
              <div className="service-icon">
                <IconComponent style={{fontSize: '2rem', color: '#22c55e'}} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button className="service-btn">Learn More</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Services;