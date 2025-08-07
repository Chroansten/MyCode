import React, { useEffect } from 'react';
import './About.css'; // Import the CSS file for styling
export default function About() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    });

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="modern-about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text hidden">
            <h2 className="section-title">About Me</h2>
            <div className="accent-line"></div>
            <p className="intro-text">
              I'm <span className="highlight">ChronTrish</span>, a dedicated <span className="highlight">IT Support Specialist</span> with a passion for solving technical problems and helping users thrive in digital environments. With hands-on experience in troubleshooting, system maintenance, and user assistance, I ensure that technology empowers—not frustrates—people.
            </p>
            
            <div className="details-grid">
              <div className="detail-item">
                <h3>Design Philosophy</h3>
                <p className="paragraph-item">Minimal, purposeful, and user-centered design that solves real problems.</p>
              </div>
              <div className="detail-item">
                <h3>Technical Skills</h3>
                <p className="paragraph-item">React, Node.js, CSS/SASS, Figma, and modern development workflows.</p>
              </div>
              <div className="detail-item">
                <h3>OJT Experience</h3>
                <h4>Feb 2025 - June 2025</h4>
                <p className="paragraph-item" >6 Months, focusing on Manage and maintain the data in Prosecution Case Management System (PCMS) and Perform day to day administrative tasks including data entry,report generation and system troubleshooting.</p>
                </div>
                
            </div>
            <button className="cta-button">View My Work</button>
          </div>
          <div className="about-image hidden">
            <div className="image-wrapper">
              <div className="gradient-overlay"></div>
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80" 
                alt="Professional portrait" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

