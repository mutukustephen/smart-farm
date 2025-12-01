import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, DollarSign, Activity, Calendar, ArrowUpRight } from 'lucide-react';

const data = [
    { name: 'Jan', yield: 4200, rain: 45 },
    { name: 'Feb', yield: 3800, rain: 55 },
    { name: 'Mar', yield: 2500, rain: 120 },
    { name: 'Apr', yield: 3100, rain: 180 },
    { name: 'May', yield: 2100, rain: 160 },
    { name: 'Jun', yield: 2800, rain: 90 },
];

const StatCard = ({ title, value, trend, icon: Icon, color, trendValue }) => (
    <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{
                background: `var(--${color}-light)`,
                padding: '12px',
                borderRadius: '12px',
                color: `var(--${color}-dark)`
            }}>
                <Icon size={24} />
            </div>
            <span style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.85rem',
                fontWeight: '600',
                color: 'var(--success)',
                background: 'rgba(16, 185, 129, 0.1)',
                padding: '4px 8px',
                borderRadius: '20px'
            }}>
                <TrendingUp size={14} /> {trendValue}
            </span>
        </div>
        <div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{title}</p>
            <h3 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-main)' }}>{value}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginTop: '4px' }}>{trend}</p>
        </div>
    </div>
);

const Dashboard = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="container">
            <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 style={{ marginBottom: '8px' }}>Dashboard</h1>
                    <p style={{ fontSize: '1.1rem' }}>Welcome back, Farmer John</p>
                </div>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'white',
                    padding: '10px 20px',
                    borderRadius: '50px',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid #e2e8f0',
                    color: 'var(--text-muted)',
                    fontWeight: '500'
                }}>
                    <Calendar size={18} />
                    {today}
                </div>
            </header>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '32px' }}>
                <StatCard
                    title="Total Yield"
                    value="12.5 Tons"
                    trend="Compared to last month"
                    trendValue="+12%"
                    icon={Activity}
                    color="primary"
                />
                <StatCard
                    title="Revenue"
                    value="KES 540,000"
                    trend="Compared to last month"
                    trendValue="+5%"
                    icon={DollarSign}
                    color="secondary"
                />
                <StatCard
                    title="Active Workers"
                    value="8"
                    trend="Currently on shift"
                    trendValue="Stable"
                    icon={Users}
                    color="accent"
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '32px' }}>
                {/* Main Chart */}
                <div className="card" style={{ minHeight: '450px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                        <div>
                            <h3>Yield Analysis</h3>
                            <p style={{ fontSize: '0.9rem' }}>Crop performance vs Rainfall</p>
                        </div>
                        <select style={{
                            padding: '10px 16px',
                            borderRadius: '12px',
                            border: '1px solid #e2e8f0',
                            background: '#f8fafc',
                            color: 'var(--text-main)',
                            fontWeight: '500',
                            outline: 'none',
                            cursor: 'pointer'
                        }}>
                            <option>Last 6 Months</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div style={{ width: '100%', height: 320 }}>
                        <ResponsiveContainer>
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorRain" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                        padding: '12px'
                                    }}
                                    cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="yield"
                                    stroke="var(--primary)"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorYield)"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="rain"
                                    stroke="var(--accent)"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorRain)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Alerts List */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h3>Recent Activity</h3>
                        <button className="btn" style={{ padding: '8px 16px', fontSize: '0.85rem', background: 'var(--bg-main)' }}>View All</button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {[1, 2, 3].map((i) => (
                            <div key={i} style={{
                                display: 'flex',
                                gap: '16px',
                                padding: '16px',
                                background: 'var(--bg-main)',
                                borderRadius: '16px',
                                transition: 'transform 0.2s'
                            }}>
                                <div style={{
                                    minWidth: '48px',
                                    height: '48px',
                                    borderRadius: '12px',
                                    background: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: 'var(--shadow-sm)'
                                }}>
                                    <Activity size={24} color="var(--primary)" />
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
                                        <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>Soil Analysis Completed</h4>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>2h ago</span>
                                    </div>
                                    <p style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>The pH levels in Sector 4 are optimal for Maize planting.</p>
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
