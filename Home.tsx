import React from 'react';

/**
 * A simple landing page for the combined application. It directs users to
 * the different modules via the navigation bar.
 */
const Home: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Welkom bij Cijferbet</h1>
      <p>Kies een onderdeel via het menu hierboven om door te gaan.</p>
    </div>
  );
};

export default Home;