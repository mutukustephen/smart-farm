import React from 'react';
import { Link } from 'react-router-dom';
import { CloudRain, Sprout, AlertTriangle, ArrowRight, Sun } from 'lucide-react';

const MobileHome = () => {
    return (
        <div className="container" style={{ paddingBottom: '20px' }}>
            {/* Hero Section */}
            <header style={{ marginBottom: '30px', paddingTop: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', marginBottom: '4px' }}>Good Morning,</h1>
                        <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Farmer John</p>
                    </div>
                    <div style={{ background: 'white', padding: '10px', borderRadius: '50%', boxShadow: 'var(--shadow-sm)' }}>
                        <Sun size={24} color="var(--secondary)" />
                    </div>
                </div>

                <div className="card" style={{
                    background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
                    color: 'white',
                    border: 'none',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <h3 style={{ color: 'white', marginBottom: '8px' }}>Crop Health Check</h3>
                        <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '20px', fontSize: '0.9rem' }}>
                            Scan your plants to detect diseases early and protect your yield.
                        </p>
                        <Link to="/diagnose" className="btn" style={{ background: 'white', color: 'var(--primary-dark)', border: 'none' }}>
                            Start Scan <ArrowRight size={16} />
                        </Link>
                    </div>
                    {/* Decorative Circle */}
                    <div style={{
                        position: 'absolute',
                        top: '-20px',
                        right: '-20px',
                        width: '150px',
                        height: '150px',
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '50%'
                    }} />
                </div>
            </header>

            {/* Quick Stats Grid */}
            <h3 style={{ marginBottom: '16px' }}>Farm Status</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '30px' }}>
                <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '10px' }}>
                    <div style={{ background: 'var(--bg-main)', padding: '12px', borderRadius: '50%' }}>
                        <CloudRain size={24} color="var(--accent)" />
                    </div>
                    <div>
                        <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: '700' }}>24°C</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Light Rain</span>
                    </div>
                </div>

                <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '10px' }}>
                    <div style={{ background: 'var(--bg-main)', padding: '12px', borderRadius: '50%' }}>
                        <Sprout size={24} color="var(--primary)" />
                    </div>
                    <div>
                        <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: '700' }}>Healthy</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Maize Crop</span>
                    </div>
                </div>
            </div>

            {/* Alerts Section */}
            <h3 style={{ marginBottom: '16px' }}>Recent Alerts</h3>
            <div className="card" style={{ borderLeft: '4px solid var(--danger)', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ background: '#fef2f2', padding: '8px', borderRadius: '8px' }}>
                    <AlertTriangle size={20} color="var(--danger)" />
                </div>
                <div>
                    <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>Pest Outbreak Risk</h4>
                    <p style={{ fontSize: '0.85rem' }}>Fall Armyworm reported in neighboring farms (5km radius).</p>
                </div>
            </div>
        </div>
    );
};

export default MobileHome;
