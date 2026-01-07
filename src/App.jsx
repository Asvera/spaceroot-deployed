import React, { useEffect } from 'react';

const App = () => {
  useEffect(() => {
    // Redirect to Google as soon as the component is mounted
    window.location.replace('https://www.google.com');
  }, []); // Empty dependency array ensures this runs once after the component is mounted

  return (
    <div>
      <h1>Redirecting...</h1>
    </div>
  );
};

export default App;
