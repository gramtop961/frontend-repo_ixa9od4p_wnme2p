import React, { useEffect } from 'react';
import Hero from './components/Hero';
import Offerings from './components/Offerings';
import Trust from './components/Trust';
import Contact from './components/Contact';

const App = () => {
  useEffect(() => {
    document.title = 'Spacesworks - Premium Coworking & Private Office Spaces';
    const meta = document.querySelector('meta[name="description"]');
    const description =
      'Flexible coworking spaces, private offices, and virtual offices for professionals and startups. 24/7 access, prime locations, modern amenities.';
    if (meta) {
      meta.setAttribute('content', description);
    } else {
      const m = document.createElement('meta');
      m.setAttribute('name', 'description');
      m.setAttribute('content', description);
      document.head.appendChild(m);
    }

    // Smooth scroll behavior for in-page anchors
    if ('scrollBehavior' in document.documentElement.style) {
      document.documentElement.style.scrollBehavior = 'smooth';
    }
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'hsl(0 0% 0%)' }}>
      <Hero />
      <Offerings />
      <Trust />
      <Contact />
    </div>
  );
};

export default App;
