import React from 'react';
import { resumeData } from '../data/resume';

const Stats = () => {
    return (
        <section className="stats-grid">
            {Object.entries(resumeData.stats).map(([key, value]) => (
                <div key={key} className="glass stat-card group">
                    <h3 className="stat-value transform group-hover:scale-110 transition-transform">{value}</h3>
                    <p className="stat-label">{key}</p>
                </div>
            ))}
        </section>
    );
};
export default Stats;
