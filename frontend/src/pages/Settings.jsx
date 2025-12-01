import React from 'react';
import { User, Settings as SettingsIcon, Database, Moon, Globe, LogOut, ChevronRight, Shield } from 'lucide-react';

const Section = ({ title, children }) => (
    <div className="card" style={{ marginBottom: '20px', padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f9', background: '#f8fafc' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</h3>
        </div>
        <div>{children}</div>
    </div>
);

const SettingItem = ({ icon: Icon, label, value, type = 'arrow', color = 'var(--text-muted)' }) => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 20px',
        borderBottom: '1px solid #f1f5f9',
        cursor: 'pointer',
        transition: 'background 0.2s'
    }}
        className="setting-item"
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Icon size={20} color={color} />
            <span style={{ fontWeight: '500' }}>{label}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {value && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{value}</span>}
            {type === 'arrow' && <ChevronRight size={16} color="var(--text-muted)" />}
            {type === 'toggle' && (
                <div style={{ width: '36px', height: '20px', background: 'var(--primary)', borderRadius: '10px', position: 'relative' }}>
                    <div style={{ width: '16px', height: '16px', background: 'white', borderRadius: '50%', position: 'absolute', top: '2px', right: '2px' }} />
                </div>
            )}
        </div>
    </div>
);

const Settings = () => {
    return (
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '80px' }}>
            <header style={{ marginBottom: '30px' }}>
                <h1>Settings</h1>
                <p>Manage your account and preferences.</p>
            </header>

            {/* Profile Card */}
            <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
                <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '1.5rem',
                    fontWeight: 'bold'
                }}>
                    FJ
                </div>
                <div style={{ flex: 1 }}>
                    <h3 style={{ marginBottom: '4px' }}>Farmer John</h3>
                    <p style={{ fontSize: '0.9rem' }}>john.doe@mojavefarm.com</p>
                </div>
                <button className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Edit</button>
            </div>

            <Section title="General">
                <SettingItem icon={Moon} label="Dark Mode" type="toggle" />
                <SettingItem icon={Globe} label="Language" value="English" />
            </Section>

            <Section title="Data & Privacy">
                <SettingItem icon={Database} label="Data Controls" />
                <SettingItem icon={Shield} label="Privacy Policy" />
                <div style={{ padding: '16px 20px', borderTop: '1px solid #f1f5f9' }}>
                    <button style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--danger)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '1rem',
                        fontWeight: '500',
                        cursor: 'pointer'
                    }}>
                        <LogOut size={20} /> Sign Out
                    </button>
                </div>
            </Section>

            <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '40px' }}>
                Mojave Smart Farm v1.0.2
            </div>
        </div>
    );
};

export default Settings;
