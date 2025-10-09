import { useState } from 'react';
import './Sidebar.css';
import { 
  FaHome, 
  FaUser, 
  FaCogs, 
  FaBriefcase, 
  FaPhone,
  FaBars,
  FaTimes 
} from 'react-icons/fa';

const Sidebar = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', icon: FaHome },
    { id: 'about', label: 'About', icon: FaUser },
    { id: 'services', label: 'Services', icon: FaCogs },
    { id: 'portfolio', label: 'Portfolio', icon: FaBriefcase },
    { id: 'contact', label: 'Contact', icon: FaPhone },
  ];

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleMenuClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false); // Close sidebar on mobile after selection
  };

  return (
    <>
      {/* Hamburger Menu Button */}
      <button 
        className="hamburger-btn"
        onClick={toggleSidebar}
        aria-label="Toggle menu"
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}

      {/* Sidebar */}
      <nav className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <h2>Navigation</h2>
        </div>
        
        <ul className="sidebar-menu">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <li key={item.id} className="sidebar-item">
                <button
                  className={`sidebar-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => handleMenuClick(item.id)}
                >
                  <span className="sidebar-icon">
                    <IconComponent />
                  </span>
                  <span className="sidebar-text">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="sidebar-footer">
          <p>&copy; 2025 React Sidebar</p>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;