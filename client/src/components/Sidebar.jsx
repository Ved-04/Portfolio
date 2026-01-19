import React, { useState, useEffect } from 'react';
import { resumeData } from '../data/resume';
import { FaUser, FaCode, FaBriefcase, FaEnvelope, FaGithub, FaLinkedin, FaGraduationCap, FaSun, FaMoon } from 'react-icons/fa';
import { SiSalesforce } from 'react-icons/si';
import vedangPhoto from '../assets/vedangphoto2.jpeg';


const Sidebar = ({ isOpen, toggle }) => {
    const navItems = [
        { id: 'hero', label: 'Home', icon: <FaUser /> },
        { id: 'skills', label: 'Skills', icon: <FaCode /> },
        { id: 'experience', label: 'Experience', icon: <FaBriefcase /> },
        { id: 'projects', label: 'Projects', icon: <FaCode /> },
        { id: 'certifications', label: 'Certifications', icon: <FaGraduationCap /> },
        { id: 'contact', label: 'Contact', icon: <FaEnvelope /> },
    ];

    return (
        <aside className={`sidebar glass ${isOpen ? 'open' : ''}`}>
            <div>
                <div className="sidebar-header">
                    <div className="profile-icon overflow-hidden p-0">
                        <img
                            src={vedangPhoto}
                            alt={resumeData.name}
                            className="w-full h-full object-cover"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%' }}
                        />
                    </div>
                </div>
                <div className="text-center mb-4">
                    <h1 className="gradient-text text-xl">{resumeData.name}</h1>
                    <p className="role-text">{resumeData.role}</p>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            onClick={toggle}
                            className="nav-item"
                        >
                            <span className="text-primary">{item.icon}</span>
                            <span className="font-medium">{item.label}</span>
                        </a>
                    ))}
                </nav>
            </div>

            <div className="sidebar-footer">
                <a href={resumeData.links.github} target="_blank" rel="noreferrer"><FaGithub /></a>
                <a href={resumeData.links.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /></a>
                <a href={resumeData.links.trailhead} target="_blank" rel="noreferrer"><SiSalesforce /></a>
            </div>
        </aside>
    );
};

export default Sidebar;
