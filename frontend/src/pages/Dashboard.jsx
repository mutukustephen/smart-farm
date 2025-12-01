import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react';

const data = [
    { name: 'Jan', yield: 4000, rain: 2400 },
    { name: 'Feb', yield: 3000, rain: 1398 },
    { name: 'Mar', yield: 2000, rain: 9800 },
    { name: 'Apr', yield: 2780, rain: 3908 },
    { name: 'May', yield: 1890, rain: 4800 },
    { name: 'Jun', yield: 2390, rain: 3800 },
];

const StatCard = ({ title, value, trend, icon: Icon, color }) => (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{
            background: `var(--${color}-light, #f3f4f6)`,
            padding: '16px',
            borderRadius: '12px',
            color: `var(--${color}, #64748b)`
        }}>
            <Icon size={24} />
        </div>
        <div>
            <p style={{ fontSize: '0.9rem', marginBottom: '4px' }}>{title}</p>
            <h3 style={{ fontSize: '1.5rem' }}>{value}</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <TrendingUp size={12} /> {trend}
            </span>
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <div className="container">
            <header style={{ marginBottom: '30px' }}>
                <h1>Overview</h1>
                <p>Welcome back! Here's what's happening on your farm.</p>
            </header>

            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                <StatCard title="Total Yield" value="12.5 Tons" trend="+12% from last month" icon={Activity} color="primary" />
                <StatCard title="Revenue" value="$4,200" trend="+5% from last month" icon={DollarSign} color="secondary" />
                <StatCard title="Active Workers" value="8" trend="Stable" icon={Users} color="accent" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
                {/* Main Chart */}
                <div className="card" style={{ minHeight: '400px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3>Yield vs Rainfall</h3>
                        <select style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                            <option>Last 6 Months</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorRain" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-lg)' }}
                                />
                                <Area type="monotone" dataKey="yield" stroke="var(--primary)" fillOpacity={1} fill="url(#colorYield)" />
                                <Area type="monotone" dataKey="rain" stroke="var(--accent)" fillOpacity={1} fill="url(#colorRain)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Alerts List */}
                <div className="card">
                    <h3>Recent Activity</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
                        {[1, 2, 3].map((i) => (
                            <div key={i} style={{ display: 'flex', gap: '16px', paddingBottom: '16px', borderBottom: i < 3 ? '1px solid #f1f5f9' : 'none' }}>
                                <div style={{ minWidth: '40px', height: '40px', borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Activity size={20} color="var(--text-muted)" />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '0.95rem' }}>Soil Analysis Completed</h4>
                                    <p style={{ fontSize: '0.85rem' }}>The pH levels in Sector 4 are optimal for Maize planting.</p>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>2 hours ago</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
