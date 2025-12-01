import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Activity, Camera, Settings, Leaf, MessageSquare } from 'lucide-react';
import Dashboard from './pages/Dashboard';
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
                <Activity size={20} />
                <span>Dashboard</span>
            </Link>
            <Link to="/diagnose" className={`sidebar-item ${isActive('/diagnose')}`}>
                <Camera size={20} />
                <span>Diagnose</span>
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

const Sidebar = () => (
    <div className="sidebar">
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
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/diagnose" element={<Diagnose />} />
                        <Route path="/chat" element={<Chat />} />
                        <Route path="/settings" element={<SettingsPage />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
