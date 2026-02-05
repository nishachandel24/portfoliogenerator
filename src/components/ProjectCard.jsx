export default function ProjectCard({ project, isDarkMode }) {
  return (
    <div className="project-card">
      <div className="project-header">
        <h3>{project.title || 'Untitled Project'}</h3>
        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
            🔗 View Project
          </a>
        )}
      </div>
      {project.description && <p className="project-description">{project.description}</p>}
      {project.techStack && (
        <div className="project-tech">
          <strong>Tech Stack:</strong>
          <div className="tech-tags">
            {project.techStack.split(',').map((tech, index) => (
              <span key={index} className="tech-tag">
                {tech.trim()}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
