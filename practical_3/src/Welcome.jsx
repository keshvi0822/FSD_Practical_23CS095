import React, { useState, useEffect } from 'react';

const Welcome = () => {
  // State to store the current date and time
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  // Function to format the date and time in a readable format
  const formatDateTime = (date) => {
    const options = {
      weekday: 'long',        // Monday, Tuesday, etc.
      year: 'numeric',        // 2025
      month: 'long',          // September, October, etc.
      day: 'numeric',         // 1, 2, 3, etc.
      hour: '2-digit',        // 01, 02, etc.
      minute: '2-digit',      // 01, 02, etc.
      second: '2-digit',      // 01, 02, etc.
      hour12: true           // 12-hour format with AM/PM
    };
    return date.toLocaleDateString('en-US', options);
  };

  // useEffect hook to set up the setInterval for updating time
  useEffect(() => {
    console.log('Setting up time interval...');
    
    // Update the time immediately when component mounts
    setCurrentDateTime(new Date());

    // Set up interval to update time every second (1000ms)
    const timeInterval = setInterval(() => {
      console.log('Updating time...');
      setCurrentDateTime(new Date());
    }, 1000);

    // Cleanup function to clear interval when component unmounts
    // This prevents memory leaks and ensures proper cleanup
    return () => {
      console.log('Cleaning up time interval...');
      clearInterval(timeInterval);
    };
  }, []); // Empty dependency array means this effect runs once on mount

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        {/* Welcome title */}
        <h1 className="welcome-title">Welcome to React!</h1>
        
        {/* Date and time display section */}
        <div className="datetime-container">
          <h2 className="datetime-label">Current Date & Time:</h2>
          <div className="datetime-display">
            {formatDateTime(currentDateTime)}
          </div>
          <p className="update-info">
            Updates every second using setInterval()
          </p>
        </div>

        {/* Welcome message */}
        <div className="message-section">
          <p className="welcome-message">
          </p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;