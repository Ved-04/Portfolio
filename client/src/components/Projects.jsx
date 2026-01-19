import React, { useState } from 'react';
import { resumeData } from '../data/resume';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
    const [filter, setFilter] = useState('All');

    // Extract categories dynamically + 'All'
    const filters = ['All', ...new Set(resumeData.projects.map(p => p.category))];

    const filteredProjects = filter === 'All'
        ? resumeData.projects
        : resumeData.projects.filter(p => p.category === filter);

    return (
        <section id="projects" className="mb-20 scroll-mt-20">
            <div className="projects-header">
                <h2 className="section-title mb-0">Featured Projects</h2>

                <div className="project-filters">
                    {filters.map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`filter-btn ${filter === f ? 'active' : 'inactive'}`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="projects-grid">
                {filteredProjects.map((project, index) => (
                    <div key={index} className="glass project-card group">
                        <div className="project-header">
                            <span className="project-category">{project.category}</span>
                            <div className="project-links">
                                <a href={project.links.code} target="_blank" rel="noreferrer"><FaGithub /></a>
                                <a href={project.links.demo} target="_blank" rel="noreferrer"><FaExternalLinkAlt /></a>
                            </div>
                        </div>

                        <h3 className="project-title group-hover:text-primary transition-colors">{project.title}</h3>
                        <p className="project-desc">{project.description}</p>

                        <div className="project-tech">
                            {project.tech}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
export default Projects;
