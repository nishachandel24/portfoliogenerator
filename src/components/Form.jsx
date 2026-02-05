import { useState, useEffect } from 'react';
import { enhanceBio, enhanceProjectDescription } from '../utils/aiEnhancer';

export default function Form({ data, onChange }) {
  const [formData, setFormData] = useState(data);

  // Update formData when data prop changes
  useEffect(() => {
    setFormData(data);
  }, [data]);

  // Handle input change for text fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    onChange(updated);
  };

  // Handle contact field changes
  const handleContactChange = (e) => {
    const { name, value } = e.target;
    const updated = {
      ...formData,
      contact: { ...formData.contact, [name]: value },
    };
    setFormData(updated);
    onChange(updated);
  };

  // Handle social field changes
  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    const updated = {
      ...formData,
      social: { ...formData.social, [name]: value },
    };
    setFormData(updated);
    onChange(updated);
  };

  // Handle skills input
  const handleSkillsChange = (e) => {
    const { value } = e.target;
    const skills = value.split(',').map((skill) => skill.trim()).filter((skill) => skill);
    const updated = { ...formData, skills };
    setFormData(updated);
    onChange(updated);
  };

  // Handle project add
  const handleAddProject = () => {
    const newProject = {
      id: Date.now(),
      title: '',
      description: '',
      techStack: '',
      link: '',
    };
    const updated = {
      ...formData,
      projects: [...formData.projects, newProject],
    };
    setFormData(updated);
    onChange(updated);
  };

  // Handle project change
  const handleProjectChange = (id, field, value) => {
    const updated = {
      ...formData,
      projects: formData.projects.map((project) =>
        project.id === id ? { ...project, [field]: value } : project
      ),
    };
    setFormData(updated);
    onChange(updated);
  };

  // Handle enhance project description
  const handleEnhanceProject = (id) => {
    const project = formData.projects.find((p) => p.id === id);
    if (project && project.description) {
      const enhanced = enhanceProjectDescription(project.description);
      handleProjectChange(id, 'description', enhanced);
    }
  };

  // Handle remove project
  const handleRemoveProject = (id) => {
    const updated = {
      ...formData,
      projects: formData.projects.filter((project) => project.id !== id),
    };
    setFormData(updated);
    onChange(updated);
  };

  // Handle education add
  const handleAddEducation = () => {
    const newEducation = {
      id: Date.now(),
      school: '',
      degree: '',
      field: '',
      year: '',
    };
    const updated = {
      ...formData,
      education: [...formData.education, newEducation],
    };
    setFormData(updated);
    onChange(updated);
  };

  // Handle education change
  const handleEducationChange = (id, field, value) => {
    const updated = {
      ...formData,
      education: formData.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    };
    setFormData(updated);
    onChange(updated);
  };

  // Handle remove education
  const handleRemoveEducation = (id) => {
    const updated = {
      ...formData,
      education: formData.education.filter((edu) => edu.id !== id),
    };
    setFormData(updated);
    onChange(updated);
  };

  return (
    <form className="form-container">
      {/* Basic Information */}
      <fieldset>
        <legend>Basic Information</legend>
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="e.g., John Doe"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="role">Role / Title *</label>
          <input
            type="text"
            id="role"
            name="role"
            value={formData.role}
            onChange={handleInputChange}
            placeholder="e.g., Frontend Developer"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="bio">About You (Bio)</label>
          <textarea
            id="bio"
            name="bio"
            value={formData.bio}
            onChange={handleInputChange}
            placeholder="Tell us about yourself..."
            rows="4"
          />
          {formData.bio && (
            <button
              type="button"
              className="enhance-btn"
              onClick={() => {
                const enhanced = enhanceBio(formData.bio);
                handleInputChange({ target: { name: 'bio', value: enhanced } });
              }}
            >
              ✨ Enhance Bio
            </button>
          )}
        </div>
      </fieldset>

      {/* Skills */}
      <fieldset>
        <legend>Skills</legend>
        <div className="form-group">
          <label htmlFor="skills">Skills (comma-separated)</label>
          <input
            type="text"
            id="skills"
            value={formData.skills.join(', ')}
            onChange={handleSkillsChange}
            placeholder="e.g., React, JavaScript, CSS, Node.js"
          />
        </div>
      </fieldset>

      {/* Projects */}
      <fieldset>
        <legend>Projects</legend>
        {formData.projects.map((project, index) => (
          <div key={project.id} className="project-form-item">
            <h4>Project {index + 1}</h4>
            <div className="form-group">
              <label>Project Title</label>
              <input
                type="text"
                value={project.title}
                onChange={(e) => handleProjectChange(project.id, 'title', e.target.value)}
                placeholder="e.g., E-commerce Platform"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={project.description}
                onChange={(e) => handleProjectChange(project.id, 'description', e.target.value)}
                placeholder="Describe your project..."
                rows="3"
              />
              {project.description && (
                <button
                  type="button"
                  className="enhance-btn"
                  onClick={() => handleEnhanceProject(project.id)}
                >
                  ✨ Enhance Description
                </button>
              )}
            </div>
            <div className="form-group">
              <label>Tech Stack</label>
              <input
                type="text"
                value={project.techStack}
                onChange={(e) => handleProjectChange(project.id, 'techStack', e.target.value)}
                placeholder="e.g., React, Node.js, MongoDB"
              />
            </div>
            <div className="form-group">
              <label>Project Link</label>
              <input
                type="url"
                value={project.link}
                onChange={(e) => handleProjectChange(project.id, 'link', e.target.value)}
                placeholder="https://example.com"
              />
            </div>
            <button
              type="button"
              className="remove-btn"
              onClick={() => handleRemoveProject(project.id)}
            >
              Remove Project
            </button>
          </div>
        ))}
        <button type="button" className="add-btn" onClick={handleAddProject}>
          + Add Project
        </button>
      </fieldset>

      {/* Education */}
      <fieldset>
        <legend>Education</legend>
        {formData.education.map((edu, index) => (
          <div key={edu.id} className="education-form-item">
            <h4>Education {index + 1}</h4>
            <div className="form-group">
              <label>School / University</label>
              <input
                type="text"
                value={edu.school}
                onChange={(e) => handleEducationChange(edu.id, 'school', e.target.value)}
                placeholder="e.g., Stanford University"
              />
            </div>
            <div className="form-group">
              <label>Degree</label>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => handleEducationChange(edu.id, 'degree', e.target.value)}
                placeholder="e.g., Bachelor of Science"
              />
            </div>
            <div className="form-group">
              <label>Field of Study</label>
              <input
                type="text"
                value={edu.field}
                onChange={(e) => handleEducationChange(edu.id, 'field', e.target.value)}
                placeholder="e.g., Computer Science"
              />
            </div>
            <div className="form-group">
              <label>Year</label>
              <input
                type="text"
                value={edu.year}
                onChange={(e) => handleEducationChange(edu.id, 'year', e.target.value)}
                placeholder="e.g., 2023"
              />
            </div>
            <button
              type="button"
              className="remove-btn"
              onClick={() => handleRemoveEducation(edu.id)}
            >
              Remove Education
            </button>
          </div>
        ))}
        <button type="button" className="add-btn" onClick={handleAddEducation}>
          + Add Education
        </button>
      </fieldset>

      {/* Contact Information */}
      <fieldset>
        <legend>Contact Information</legend>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.contact.email}
            onChange={handleContactChange}
            placeholder="your.email@example.com"
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.contact.phone}
            onChange={handleContactChange}
            placeholder="+1 (555) 000-0000"
          />
        </div>
        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.contact.location}
            onChange={handleContactChange}
            placeholder="e.g., San Francisco, CA"
          />
        </div>
      </fieldset>

      {/* Social Links */}
      <fieldset>
        <legend>Social Links</legend>
        <div className="form-group">
          <label htmlFor="github">GitHub</label>
          <input
            type="url"
            id="github"
            name="github"
            value={formData.social.github}
            onChange={handleSocialChange}
            placeholder="https://github.com/yourname"
          />
        </div>
        <div className="form-group">
          <label htmlFor="linkedin">LinkedIn</label>
          <input
            type="url"
            id="linkedin"
            name="linkedin"
            value={formData.social.linkedin}
            onChange={handleSocialChange}
            placeholder="https://linkedin.com/in/yourname"
          />
        </div>
      </fieldset>
    </form>
  );
}
