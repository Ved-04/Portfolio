import React, { useState } from 'react';
import { resumeData } from '../data/resume';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="mb-20 scroll-mt-20">
            <h2 className="section-title">Get In Touch</h2>
            <div className="contact-grid" style={{ gridTemplateColumns: '1fr' }}>
                {/* Contact Info */}
                <div className="contact-info" style={{ alignItems: 'center', textAlign: 'center' }}>
                    <p className="text-gray-400 text-lg" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        I’m always open to exciting opportunities and meaningful conversations. Feel free to reach out — I’d love to connect! 🚀
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
                        <div className="contact-item">
                            <div className="contact-icon"><FaEnvelope /></div>
                            <a href={`mailto:${resumeData.email}`} className="hover:text-primary transition-colors">{resumeData.email}</a>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon"><FaPhone /></div>
                            <span>{resumeData.phone}</span>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon"><FaMapMarkerAlt /></div>
                            <span>{resumeData.location}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Contact;
