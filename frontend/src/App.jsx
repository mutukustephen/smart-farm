import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Activity, Camera, Settings, Sprout, Leaf, MessageSquare } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import MobileHome from './pages/MobileHome';
import Diagnose from './pages/Diagnose';
import Chat from './pages/Chat';
import SettingsPage from './pages/Settings';
import './index.css';

const NavLinks = () => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <>
            <Link to="/" className={`sidebar-item ${isActive('/')}`}>
                <Home size={20} />
                <span>Home</span>
            </Link>
            <Link to="/diagnose" className={`sidebar-item ${isActive('/diagnose')}`}>
                <Camera size={20} />
                <span>Diagnose</span>
            </Link>
            <Link to="/dashboard" className={`sidebar-item ${isActive('/dashboard')}`}>
                <Activity size={20} />
                <span>Dashboard</span>
            </Link>
            <Link to="/chat" className={`sidebar-item ${isActive('/chat')}`}>
                <MessageSquare size={20} />
                <span>Ask AI</span>
            </Link>
            <div style={{ marginTop: 'auto' }}></div>
            <Link to="/settings" className={`sidebar-item ${isActive('/settings')}`}>
                <Settings size={20} />
                <span>Settings</span>
            </Link>
        </>
    );
};

const MobileNav = () => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <div className="mobile-nav">
            <Link to="/" className={`mobile-nav-item ${isActive('/')}`}>
                <Home size={24} />
                <span>Home</span>
            </Link>
            <Link to="/diagnose" className={`mobile-nav-item ${isActive('/diagnose')}`}>
                <div style={{
                    background: 'var(--primary)',
                    padding: '12px',
                    borderRadius: '50%',
                    marginTop: '-20px',
                    boxShadow: '0 4px 10px rgba(16, 185, 129, 0.4)'
                }}>
                    <Camera size={24} color="white" />
                </div>
                <span style={{ marginTop: '4px' }}>Scan</span>
            </Link>
            <Link to="/dashboard" className={`mobile-nav-item ${isActive('/dashboard')}`}>
                <Activity size={24} />
                <span>Stats</span>
            </Link>
            <Link to="/chat" className={`mobile-nav-item ${isActive('/chat')}`}>
                <MessageSquare size={24} />
                <span>Chat</span>
            </Link>
        </div>
    );
};

const Sidebar = () => (
    <div className="sidebar desktop-only">
        <div className="sidebar-brand">
            <Leaf size={28} />
            <span>Mojave</span>
        </div>
        <nav className="sidebar-nav" style={{ height: '100%' }}>
            <NavLinks />
        </nav>
    </div>
);

function App() {
    return (
        <Router>
            <div className="app-container">
                <Sidebar />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<MobileHome />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/diagnose" element={<Diagnose />} />
                        <Route path="/chat" element={<Chat />} />
                        <Route path="/settings" element={<SettingsPage />} />
                    </Routes>
                </main>

                <div className="mobile-only">
                    <MobileNav />
                </div>
            </div>
        </Router>
    );
}

export default App;
