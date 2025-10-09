import React from 'react';
import { FaRocket, FaMobile, FaBolt } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="page-content">
      <h1>Welcome to Home</h1>
      <p>
        This is the home page of our React Sidebar Navigation demo. 
        The sidebar navigation menu allows you to easily switch between different sections.
      </p>
      <div className="content-grid">
        <div className="card">
          <h3><FaRocket style={{marginRight: '8px'}} />Fast Navigation</h3>
          <p>Quick access to all sections through the sidebar menu</p>
        </div>
        <div className="card">
          <h3><FaMobile style={{marginRight: '8px'}} />Mobile Responsive</h3>
          <p>Works perfectly on all device sizes with hamburger menu</p>
        </div>
        <div className="card">
          <h3><FaBolt style={{marginRight: '8px'}} />React Hooks</h3>
          <p>Built using modern React hooks like useState for state management</p>
        </div>
      </div>
    </div>
  );
};

export default Home;