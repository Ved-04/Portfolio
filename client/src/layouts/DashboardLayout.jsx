import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { FaBars, FaTimes } from 'react-icons/fa';

const DashboardLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="grid-dashboard relative">
            <Sidebar isOpen={sidebarOpen} toggle={() => setSidebarOpen(false)} />

            {/* Mobile Toggle Button */}
            <button
                className="md:hidden fixed top-4 right-4 z-50 p-3 glass text-primary rounded-full"
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
                {sidebarOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <main className="main-content">
                <div className="content-container">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
