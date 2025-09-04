// src/App.js
import React, { useEffect } from 'react'; // Import useEffect
import { useLocation, Routes, Route } from 'react-router-dom'; // Import routing hooks/components
import Navbar from './components/Navbar';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Import your section components
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

// Create a component to hold all your sections
// This represents the single "page" content
const Home = () => {
  const location = useLocation(); // Hook to access current location/hash

  useEffect(() => {
    // Function to handle scrolling to the element based on hash
    const scrollToSection = () => {
      const { hash } = location;
      if (hash) {
        // Remove the '#' from the hash
        const elementId = hash.substring(1);
        const element = document.getElementById(elementId);
        if (element) {
          // Use smooth scrolling
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
      // Optional: If no hash, scroll to top or a default section
      // else {
      //   window.scrollTo({ top: 0, behavior: 'smooth' });
      // }
    };

    // Scroll on initial load (e.g., if user visits mysite.com/#contact)
    scrollToSection();

    // Optional: Add a small delay if content might load dynamically
    // const timer = setTimeout(scrollToSection, 100);
    // return () => clearTimeout(timer);
  }, [location]); // Re-run effect when location (including hash) changes

  return (
    <>
      {/* Your sections go here */}
      <Hero />
      <About />
      <Projects />
      <Contact />
    </>
  );
};

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Routes>
          <Route path="/*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;