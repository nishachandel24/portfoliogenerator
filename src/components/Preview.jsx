import ProjectCard from './ProjectCard';

export default function Preview({ data, isDarkMode }) {
  return (
    <div className="preview-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-name">{data.name || 'Your Name'}</h1>
          <p className="hero-role">{data.role || 'Your Role / Title'}</p>
        </div>
      </section>

      {/* About Section */}
      {data.bio && (
        <section className="about-section">
          <h2>About</h2>
          <p>{data.bio}</p>
        </section>
      )}

      {/* Skills Section */}
      {data.skills.length > 0 && (
        <section className="skills-section">
          <h2>Skills</h2>
          <div className="skills-grid">
            {data.skills.map((skill, index) => (
              <div key={index} className="skill-badge">
                {skill}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects Section */}
      {data.projects.length > 0 && (
        <section className="projects-section">
          <h2>Projects</h2>
          <div className="projects-grid">
            {data.projects.map((project) => (
              <ProjectCard key={project.id} project={project} isDarkMode={isDarkMode} />
            ))}
          </div>
        </section>
      )}

      {/* Education Section */}
      {data.education.length > 0 && (
        <section className="education-section">
          <h2>Education</h2>
          <div className="education-list">
            {data.education.map((edu, index) => (
              <div key={edu.id} className="education-item">
                <div className="education-header">
                  <h3>{edu.degree || 'Degree'}</h3>
                  {edu.year && <span className="education-year">{edu.year}</span>}
                </div>
                <p className="education-school">{edu.school || 'School / University'}</p>
                {edu.field && <p className="education-field">Field: {edu.field}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="contact-section">
        <h2>Contact</h2>
        <div className="contact-info">
          {data.contact.email && (
            <a href={`mailto:${data.contact.email}`} className="contact-link">
              📧 {data.contact.email}
            </a>
          )}
          {data.contact.phone && (
            <a href={`tel:${data.contact.phone}`} className="contact-link">
              📱 {data.contact.phone}
            </a>
          )}
          {data.contact.location && <p className="contact-link">📍 {data.contact.location}</p>}
        </div>
        <div className="social-links">
          {data.social.github && (
            <a href={data.social.github} target="_blank" rel="noopener noreferrer" className="social-link">
              GitHub
            </a>
          )}
          {data.social.linkedin && (
            <a href={data.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
              LinkedIn
            </a>
          )}
        </div>
      </section>

      {/* Export Buttons */}
      <section className="export-section">
        <button className="export-btn" onClick={() => exportAsHTML(data)}>
          📥 Export as HTML
        </button>
        <button className="export-btn" onClick={() => exportAsComponent(data)}>
          📋 Export as React Component
        </button>
      </section>
    </div>
  );
}

// Function to export portfolio as HTML
function exportAsHTML(data) {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.name || 'Portfolio'}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #f8f9fa;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      background: white;
      box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
    }
    
    .hero-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 60px 20px;
      text-align: center;
      border-radius: 8px;
      margin-bottom: 40px;
    }
    
    .hero-name {
      font-size: 3em;
      margin-bottom: 10px;
    }
    
    .hero-role {
      font-size: 1.5em;
      opacity: 0.9;
    }
    
    section {
      margin-bottom: 40px;
    }
    
    h2 {
      font-size: 1.8em;
      margin-bottom: 20px;
      color: #333;
      border-bottom: 2px solid #667eea;
      padding-bottom: 10px;
    }
    
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 10px;
    }
    
    .skill-badge {
      background: #667eea;
      color: white;
      padding: 10px 15px;
      border-radius: 20px;
      text-align: center;
      font-weight: 500;
    }
    
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }
    
    .project-card {
      border: 1px solid #ddd;
      padding: 20px;
      border-radius: 8px;
      background: #f9f9f9;
      transition: transform 0.2s;
    }
    
    .project-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    
    .project-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }
    
    .project-header h3 {
      color: #667eea;
    }
    
    .tech-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }
    
    .tech-tag {
      background: #e0e7ff;
      color: #667eea;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 0.85em;
    }
    
    .education-item {
      border-left: 4px solid #667eea;
      padding-left: 20px;
      margin-bottom: 20px;
    }
    
    .contact-info {
      margin-bottom: 20px;
    }
    
    .contact-link {
      display: inline-block;
      margin-right: 20px;
      margin-bottom: 10px;
      color: #667eea;
      text-decoration: none;
    }
    
    .social-links {
      display: flex;
      gap: 15px;
    }
    
    .social-link {
      display: inline-block;
      background: #667eea;
      color: white;
      padding: 10px 20px;
      border-radius: 5px;
      text-decoration: none;
      font-weight: 500;
    }
    
    a {
      color: #667eea;
    }
    
    @media (max-width: 768px) {
      .hero-name {
        font-size: 2em;
      }
      
      .hero-role {
        font-size: 1.2em;
      }
      
      .projects-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <section class="hero-section">
      <h1 class="hero-name">${escapeHTML(data.name)}</h1>
      <p class="hero-role">${escapeHTML(data.role)}</p>
    </section>
    
    ${data.bio ? `<section><h2>About</h2><p>${escapeHTML(data.bio)}</p></section>` : ''}
    
    ${
      data.skills.length > 0
        ? `<section><h2>Skills</h2><div class="skills-grid">${data.skills.map((skill) => `<div class="skill-badge">${escapeHTML(skill)}</div>`).join('')}</div></section>`
        : ''
    }
    
    ${
      data.projects.length > 0
        ? `<section><h2>Projects</h2><div class="projects-grid">${data.projects
            .map(
              (project) => `
      <div class="project-card">
        <div class="project-header">
          <h3>${escapeHTML(project.title)}</h3>
          ${project.link ? `<a href="${escapeHTML(project.link)}" target="_blank">🔗 View</a>` : ''}
        </div>
        ${project.description ? `<p>${escapeHTML(project.description)}</p>` : ''}
        ${
          project.techStack
            ? `<div class="tech-tags">${project.techStack.split(',').map((tech) => `<span class="tech-tag">${escapeHTML(tech)}</span>`).join('')}</div>`
            : ''
        }
      </div>
    `
            )
            .join('')}</div></section>`
        : ''
    }
    
    ${
      data.education.length > 0
        ? `<section><h2>Education</h2><div class="education-list">${data.education
            .map(
              (edu) => `
      <div class="education-item">
        <h3>${escapeHTML(edu.degree)}</h3>
        <p>${escapeHTML(edu.school)}</p>
        ${edu.field ? `<p>Field: ${escapeHTML(edu.field)}</p>` : ''}
        ${edu.year ? `<p>${escapeHTML(edu.year)}</p>` : ''}
      </div>
    `
            )
            .join('')}</div></section>`
        : ''
    }
    
    <section><h2>Contact</h2>
      <div class="contact-info">
        ${data.contact.email ? `<a href="mailto:${escapeHTML(data.contact.email)}" class="contact-link">📧 ${escapeHTML(data.contact.email)}</a>` : ''}
        ${data.contact.phone ? `<a href="tel:${escapeHTML(data.contact.phone)}" class="contact-link">📱 ${escapeHTML(data.contact.phone)}</a>` : ''}
        ${data.contact.location ? `<p class="contact-link">📍 ${escapeHTML(data.contact.location)}</p>` : ''}
      </div>
      <div class="social-links">
        ${data.social.github ? `<a href="${escapeHTML(data.social.github)}" target="_blank" class="social-link">GitHub</a>` : ''}
        ${data.social.linkedin ? `<a href="${escapeHTML(data.social.linkedin)}" target="_blank" class="social-link">LinkedIn</a>` : ''}
      </div>
    </section>
  </div>
</body>
</html>
  `;

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${data.name || 'portfolio'}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Function to export as React component
function exportAsComponent(data) {
  const component = `import React from 'react';

export default function Portfolio() {
  const data = ${JSON.stringify(data, null, 2)};

  return (
    <div className="portfolio">
      {/* Hero Section */}
      <section className="hero-section">
        <h1>{data.name}</h1>
        <p>{data.role}</p>
      </section>

      {/* About Section */}
      {data.bio && (
        <section className="about-section">
          <h2>About</h2>
          <p>{data.bio}</p>
        </section>
      )}

      {/* Skills Section */}
      {data.skills.length > 0 && (
        <section className="skills-section">
          <h2>Skills</h2>
          <div className="skills-grid">
            {data.skills.map((skill, index) => (
              <div key={index} className="skill-badge">
                {skill}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects Section */}
      {data.projects.length > 0 && (
        <section className="projects-section">
          <h2>Projects</h2>
          {data.projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.techStack && <p>Tech: {project.techStack}</p>}
              {project.link && <a href={project.link}>View Project</a>}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
  `;

  const blob = new Blob([component], { type: 'text/javascript' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Portfolio.jsx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Helper to escape HTML special characters
function escapeHTML(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
