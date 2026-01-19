import React, { useEffect, useState } from 'react';
import { resumeData } from '../data/resume';
import { FaSun, FaMoon } from 'react-icons/fa';

const Hero = () => {
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);
    const [theme, setTheme] = useState('dark');

    const roles = ["Full Stack Developer", "Data Analyst", "Salesforce CRM"];

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    useEffect(() => {
        const handleType = () => {
            const i = loopNum % roles.length;
            const fullText = roles[i];

            setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));

            setTypingSpeed(isDeleting ? 50 : 150);

            if (!isDeleting && text === fullText) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleType, typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum, roles, typingSpeed]);

    return (
        <section id="hero" className="hero-section">
            <div className="hero-card glass animate-fade-in relative">
                {/* Theme Toggle Button */}
                <button
                    onClick={toggleTheme}
                    className="theme-toggle-btn"
                    title="Toggle Theme"
                >
                    {theme === 'dark' ? <FaSun size={20} /> : <FaMoon size={20} />}
                </button>

                {/* Decorative Gradient Blob */}
                <div className="blob"></div>

                <p className="greeting">Hi, my name is</p>
                <h1 className="name-title">
                    {resumeData.name}
                </h1>
                <h2 className="role-title">
                    I am a <span className="gradient-text">{text}</span><span className="animate-blink">|</span>
                </h2>
                <p className="intro-text">
                    {resumeData.intro}
                </p>

                <div className="hero-actions">
                    <a href="#projects" className="btn-primary">
                        View Projects
                    </a>
                    <a href="#contact" className="btn-outline">
                        Contact Me
                    </a>
                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                        View Resume
                    </a>
                    <a href="/resume.pdf" download className="btn-secondary">
                        Download Resume
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
