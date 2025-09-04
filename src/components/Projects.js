// src/components/Projects.js
import React from 'react';
import Slider from "react-slick";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "EcoTracker App",
      description: "A comprehensive environmental impact tracking application.",
      tech: ["React", "Node.js", "MongoDB"],
      imageUrl: "/p1.jpg",
      liveDemoLink: "#",
      githubLink: "#"
    },
    {
      id: 2,
      title: "TaskFlow Dashboard",
      description: "A modern project management dashboard.",
      tech: ["Vue.js", "Express", "PostgreSQL"],
      imageUrl: "/p2.jpg",
      liveDemoLink: "#",
      githubLink: "#"
    },
    {
      id: 3,
      title: "AI Recipe Generator",
      description: "An intelligent recipe recommendation system.",
      tech: ["Django", "TensorFlow", "React"],
      imageUrl: "/p3.jpg",
      liveDemoLink: "#",
      githubLink: "#"
    }
  ];

  // Custom arrow component
  const CustomArrow = ({ className, style, onClick, direction }) => (
    <button
      className={`custom-arrow ${direction}`}
      style={{ ...style }}
      onClick={onClick}
    >
      {direction === "prev" ? "<" : ">"}
    </button>
  );

  // Slick Slider settings
  const settings = {
    dots: true,             // Show dots under carousel
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    adaptiveHeight: false,
    className: "projects-carousel",
    arrows: true,
    prevArrow: <CustomArrow direction="prev" />,
    nextArrow: <CustomArrow direction="next" />,
  };

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        {/* Add the custom CSS directly inside the component */}
        <style>
          {`
            .project-slide {
              padding: 0 1rem;
              outline: none;
            }

            .project-card {
              width: 100%;
              max-width: 1000px;
              margin: 0 auto;
              border-radius: 20px;
              overflow: hidden;
              box-shadow: var(--shadow);
              transition: var(--transition);
              background: var(--bg-primary);
              position: relative;
            }

            /* Bigger project image */
            .project-image {
              height: 300px;
              background-size: cover;
              background-position: center;
              position: relative;
              overflow: hidden;
              border-top-left-radius: 20px;
              border-top-right-radius: 20px;
            }

            .project-overlay {
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: rgba(0, 0, 0, 0.7);
              display: flex;
              align-items: center;
              justify-content: center;
              opacity: 0;
              transition: var(--transition);
            }

            .project-card:hover .project-overlay {
              opacity: 1;
            }

            .project-links {
              display: flex;
              gap: 1rem;
            }

            .project-link {
              padding: 0.5rem 1rem;
              background: var(--text-light);
              color: var(--text-primary);
              text-decoration: none;
              border-radius: 25px;
              font-weight: 600;
              transition: var(--transition);
            }

            .project-link:hover {
              background: var(--primary-color);
              color: var(--text-light);
            }

            .project-content {
              padding: 2rem;
            }

            .project-content h3 {
              font-size: 1.4rem;
              margin-bottom: 0.5rem;
              color: var(--text-primary);
              text-align: center;
            }

            .project-desc {
              text-align: center;
              margin-bottom: 1.5rem;
            }

            .project-tech {
              display: flex;
              flex-wrap: wrap;
              gap: 0.5rem;
              margin: 1rem 0;
              justify-content: center;
            }

            .tech-tag {
              background: var(--bg-secondary);
              color: var(--primary-color);
              padding: 0.3rem 0.8rem;
              border-radius: 15px;
              font-size: 0.8rem;
              font-weight: 600;
            }

            /* Slick carousel container */
            .projects-carousel {
              max-width: 1200px;
              width: 100%;
              margin: 0 auto;
              position: relative;
              padding: 0;
            }

            /* Custom arrows */
            .custom-arrow {
              z-index: 2;
              width: 40px;
              height: 40px;
              border: none;
              border-radius: 50%;
              background: white;
              color: rgba(180, 16, 16, 0.6);
              font-size: 1.5rem;
              font-weight: bold;
              cursor: pointer;
              transition: all 0.3s ease;
              position: absolute;
              top: 50%;
              transform: translateY(-50%);
            }

            .custom-arrow:hover {
              background: var(--primary-color);
              color: var(--text-light);
            }

            .custom-arrow.prev {
              left: 75px;
            }

            .custom-arrow.next {
              right: 75px;
            }

            /* Dots styling */
            .projects-carousel .slick-dots {
              bottom: 20px;
            }

            .projects-carousel .slick-dots li button:before {
              font-size: 12px;
              color: var(--primary-color);
              opacity: 0.5;
            }

            .projects-carousel .slick-dots li.slick-active button:before {
              color: var(--primary-color);
              opacity: 1;
            }
          `}
        </style>

        {/* Wrap the project cards in the Slider component */}
        <Slider {...settings}>
          {projects.map((project) => (
            <div key={project.id} className="project-slide">
              <div className="project-card">
                <div
                  className="project-image"
                  style={{ backgroundImage: `url('${project.imageUrl}')` }}
                >
                  <div className="project-overlay">
                    <div className="project-links">
                      <a href={project.liveDemoLink} className="project-link" target="_blank" rel="noopener noreferrer">Live Demo</a>
                      <a href={project.githubLink} className="project-link" target="_blank" rel="noopener noreferrer">GitHub</a>
                    </div>
                  </div>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Projects;
