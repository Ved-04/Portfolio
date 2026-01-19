import React from 'react';
import { resumeData } from '../data/resume';

const Skills = () => {
    const categories = [...new Set(resumeData.skills.map(s => s.category))];

    return (
        <section id="skills" className="mb-20 scroll-mt-20">
            <h2 className="section-title">Technical Skills</h2>
            <div className="skills-grid">
                {categories.map(cat => (
                    <div key={cat} className="glass skill-card">
                        <h3 className="skill-category-title">{cat}</h3>
                        <div className="skill-tags">
                            {resumeData.skills.filter(s => s.category === cat).map(skill => (
                                <span key={skill.name} className="skill-tag">
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
export default Skills;
