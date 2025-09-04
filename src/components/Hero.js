// // src/components/Hero.js
// import React from 'react';

// const Hero = () => {
//   return (
//     <section className="hero" id="home">
//       <div className="hero-container">
//         <div className="hero-content">
//           <h1 className="main-header">Mushfika Raisa</h1>
//           <p className="hero-subtitle">Full Stack Developer & UI/UX Designer</p>
//           <p className="hero-description">
//             Crafting digital experiences that blend beautiful design with powerful functionality.
//             Passionate about creating solutions that make a difference.
//           </p>
//           <div className="cta-buttons">
//             <a href="#projects" className="btn btn-primary">View My Work</a>
//             <a href="#contact" className="btn btn-outline">Get In Touch</a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

// src/components/Hero.js
import React from 'react';
import Typewriter from 'typewriter-effect'; // Import Typewriter

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="main-header">Mushfika Raisa</h1>
          <p className="hero-subtitle"> 
            {/* Replace the static text with Typewriter component */}
            <Typewriter
              options={{
                strings: ['Full Stack Developer', 'UI/UX Designer', 'Problem Solver'], // Strings to type
                autoStart: true,     // Start automatically
                loop: true,          // Loop the animation
                delay: 50,           // Typing speed
                deleteSpeed: 50,     // Deleting speed
                // cursor: '|',      // You can customize the cursor if needed
              }}
            />
          </p>
          <p className="hero-description">
            Crafting digital experiences that blend beautiful design with powerful functionality.
            Passionate about creating solutions that make a difference.
          </p>
          <div className="cta-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;