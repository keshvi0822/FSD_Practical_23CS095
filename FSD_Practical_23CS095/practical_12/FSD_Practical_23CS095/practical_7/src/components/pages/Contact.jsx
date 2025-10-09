import React, { useState } from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaBuilding, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would typically send the data to a server
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-content">
      <h1>Contact Us</h1>
      <p>
        Get in touch with us for any questions or project inquiries.
      </p>
      
      <div className="contact-container">
        <div className="contact-info">
          <h2><FaMapMarkerAlt style={{marginRight: '8px'}} />Contact Information</h2>
          <div className="contact-item">
            <strong><FaEnvelope style={{marginRight: '8px'}} />Email:</strong>
            <p>hello@reactsidebar.com</p>
          </div>
          <div className="contact-item">
            <strong><FaPhone style={{marginRight: '8px'}} />Phone:</strong>
            <p>+1 (555) 123-4567</p>
          </div>
          <div className="contact-item">
            <strong><FaBuilding style={{marginRight: '8px'}} />Address:</strong>
            <p>123 React Street<br />JavaScript City, JS 12345</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2><FaPaperPlane style={{marginRight: '8px'}} />Send us a Message</h2>
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;