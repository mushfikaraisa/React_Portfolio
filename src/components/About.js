// src/components/About.js
import React from 'react';

const About = () => {
  return (
    <section className="section about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="about-grid">
          <div className="about-text">
            <h3>Hello! I'm Raisa</h3>
            <p>
              I'm a full-stack developer with 4+ years of experience building web applications
              that users love. I specialize in React, Node.js, and modern web technologies,
              with a keen eye for design and user experience.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies, contributing to
              open source projects, or enjoying the great outdoors with my camera in hand.
            </p>
            <p>
              <strong>Education:</strong> B.S. Computer Science, Stanford University (2019)<br />
              {/* <strong>Currently:</strong> Senior Frontend Developer at TechCorp */}
            </p>
          </div>
          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-icon">🚀</div>
              <h4>Frontend Development</h4>
              <p>React, Vue.js, TypeScript, HTML5, CSS3, SASS, Tailwind CSS</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">⚡</div>
              <h4>Backend Development</h4>
              <p>Node.js, Python, Express, Django, PostgreSQL, MongoDB</p>
            </div>
            {/* <div className="skill-card">
              <div className="skill-icon">☁️</div>
              <h4>Cloud & DevOps</h4>
              <p>AWS, Docker, Kubernetes, CI/CD, GitHub Actions</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">🎨</div>
              <h4>Design & UX</h4>
              <p>Figma, Adobe XD, Photoshop, User Research, Prototyping</p>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;