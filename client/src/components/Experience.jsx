import React from 'react';
import { resumeData } from '../data/resume';

const Experience = () => {
    return (
        <section id="experience" className="mb-20 scroll-mt-20 experience-container">
            <h2 className="section-title">Experience</h2>
            <div className="timeline-wrapper">
                {resumeData.experience.map((exp, index) => (
                    <div key={index} className="timeline-item">
                        {/* Timeline Dot */}
                        <div className="timeline-dot"></div>

                        <div className="glass experience-card">
                            <div className="exp-header">
                                <h3 className="exp-role">{exp.role}</h3>
                                <span className="exp-date">{exp.duration}</span>
                            </div>
                            <h4 className="exp-company">{exp.company}</h4>

                            <ul className="exp-list">
                                {exp.description.map((desc, i) => (
                                    <li key={i}>{desc}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
export default Experience;
