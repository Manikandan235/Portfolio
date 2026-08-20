"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Github, Linkedin, ExternalLink, Mail, MapPin, 
  Download, Globe, Layers, Smartphone, Brain, PenTool, Menu, X
} from 'lucide-react';
import { personalInfo, skills, whatIDo, projects, experience, achievements, education } from '@/lib/data';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Map string icon names to Lucide components
const IconMap = {
  Globe: <Globe className="service-icon" />,
  Layers: <Layers className="service-icon" />,
  Smartphone: <Smartphone className="service-icon" />,
  Brain: <Brain className="service-icon" />,
  PenTool: <PenTool className="service-icon" />
};

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Navigation */}
      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="container nav-container">
          <div className="logo">MR.</div>
          
          <div className="nav-links">
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Certifications', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
            ))}
          </div>

          <div className="social-links">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="social-link"><Github size={20} /></a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="social-link"><Linkedin size={20} /></a>
          </div>

          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <main className="container">
        
        {/* Hero Section */}
        <section id="home" className="hero">
          <motion.div 
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span variants={fadeInUp} className="hero-greeting">Hello, I am</motion.span>
            <motion.h1 variants={fadeInUp} className="hero-title">{personalInfo.name}</motion.h1>
            <motion.h2 variants={fadeInUp} className="hero-subtitle">
              {personalInfo.tagline}
            </motion.h2>
            <motion.p variants={fadeInUp} style={{ color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px' }}>
              {personalInfo.shortIntro}
            </motion.p>
            
            <motion.div variants={fadeInUp} className="hero-actions">
              <a href="#projects" className="btn btn-primary">View My Projects</a>
              <a href="#contact" className="btn btn-outline">Contact Me</a>
              <a href={personalInfo.resumeLink} className="btn btn-outline">
                <Download size={18} /> Resume
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
            <div className="glass-panel" style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto' }}>
              {personalInfo.about.split('\n\n').map((paragraph, index) => (
                <p key={index} style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </section>

        {/* What I Do Section */}
        <section className="section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <h2 className="section-title">What I <span className="gradient-text">Do</span></h2>
            <p className="section-subtitle">Areas where I bring technical expertise and creative problem-solving.</p>
            
            <div className="services-grid">
              {whatIDo.map((service, index) => (
                <motion.div key={index} variants={fadeInUp} className="glass-panel service-card">
                  {IconMap[service.icon]}
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
            
            <div className="skills-grid">
              {Object.entries(skills).map(([category, items], index) => (
                <motion.div key={category} variants={fadeInUp} className="glass-panel skill-category">
                  <h3 className="skill-category-title">{category}</h3>
                  <div className="skill-tags">
                    {items.map(skill => (
                      <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
            <p className="section-subtitle">A selection of my best technical work and applications.</p>
            
            <div className="projects-grid">
              {projects.map((project, index) => (
                <motion.div key={project.id} variants={fadeInUp} className="glass-panel project-card">
                  <div className="project-content">
                    <span className="project-id">{project.id} — {project.focus.split('+')[0]}</span>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <strong>Key Features:</strong>
                      <ul style={{ listStyle: 'disc', paddingLeft: '1.2rem', marginTop: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {project.features.slice(0, 3).map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="project-tech">
                      {project.technologies.map((tech, i) => (
                        <span key={i}>{tech}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.githubLink && (
                        <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                          <Github size={16} /> Code
                        </a>
                      )}
                      {project.liveLink && (
                        <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                          <ExternalLink size={16} /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="section-title"><span className="gradient-text">Experience</span></h2>
            
            <div className="timeline">
              {experience.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <h3 className="timeline-title">{exp.title}</h3>
                  <div className="timeline-subtitle">{exp.company} | {exp.period}</div>
                  <div className="timeline-desc">
                    <p>{exp.description}</p>
                    <ul>
                      {exp.contributions.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                    <div className="skill-tags" style={{ marginTop: '1.5rem' }}>
                      {exp.skills.map((skill, i) => (
                        <span key={i} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <h2 className="section-title"><span className="gradient-text">Certifications</span> & Achievements</h2>
            
            <div className="services-grid">
              {achievements.map((achievement, index) => (
                <motion.div key={index} variants={fadeInUp} className="glass-panel service-card">
                  <h3 className="service-title">{achievement.title}</h3>
                  <div style={{ color: 'var(--accent-primary)', marginBottom: '1rem', fontWeight: 600 }}>
                    {achievement.organization}
                  </div>
                  <p className="service-description">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Education Section */}
        <section id="education" className="section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="section-title"><span className="gradient-text">Education</span></h2>
            
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <h3 className="timeline-title">{edu.degree}</h3>
                  <div className="timeline-subtitle">{edu.institution}</div>
                  <div className="timeline-desc">
                    <p>{edu.status}</p>
                    <p style={{ marginTop: '1rem' }}><strong>Academic Focus:</strong></p>
                    <div className="skill-tags" style={{ marginTop: '1rem' }}>
                      {edu.learnings.map((learning, i) => (
                        <span key={i} className="skill-tag">{learning}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Career Objective Section */}
        <section className="section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', background: 'linear-gradient(145deg, rgba(25,25,25,0.6), rgba(10,10,10,0.8))' }}>
              <h2 className="section-title" style={{ marginBottom: '2rem' }}>Career <span className="gradient-text">Objective</span></h2>
              {personalInfo.careerObjective.split('\n\n').map((paragraph, index) => (
                <p key={index} style={{ marginBottom: '1.5rem', color: 'var(--text-primary)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto 1.5rem auto' }}>
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="section-title">Let's <span className="gradient-text">Connect</span></h2>
            <p className="section-subtitle">Have an idea, project, internship opportunity, or collaboration in mind? Let's build something meaningful together.</p>
            
            <div className="contact-grid">
              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-icon"><Mail size={24} /></div>
                  <div className="contact-details">
                    <h4>Email</h4>
                    <p>{personalInfo.email}</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon"><MapPin size={24} /></div>
                  <div className="contact-details">
                    <h4>Location</h4>
                    <p>{personalInfo.location}</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon"><Github size={24} /></div>
                  <div className="contact-details">
                    <h4>GitHub</h4>
                    <a href={personalInfo.github} target="_blank" rel="noreferrer"><p>https://github.com/Manikandan235/</p></a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon"><Linkedin size={24} /></div>
                  <div className="contact-details">
                    <h4>LinkedIn</h4>
                    <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"><p>linkedin.com/in/manikandan-r-l</p></a>
                  </div>
                </div>
              </div>

              <div className="glass-panel contact-form">
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="form-group">
                    <label>Name</label>
                    <input type="text" className="form-control" placeholder="Your Name" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" className="form-control" placeholder="Your Email" />
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <input type="text" className="form-control" placeholder="Subject" />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea className="form-control" placeholder="Your Message"></textarea>
                  </div>
                  <button className="btn btn-primary" style={{ width: '100%' }}>
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </section>

      </main>

      <footer>
        <div className="container">
          <div className="logo" style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>MR.</div>
          <p>© {new Date().getFullYear()} Manikandan R. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}
