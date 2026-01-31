import { useState, useEffect } from 'react';
import {
    Download,
    Filter,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
    Activity,
    Users,
    Zap,
    MoreHorizontal,
    Bell,
    ChevronDown
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell,
    PieChart,
    Pie,
    Legend
} from 'recharts';
import { leadsAPI } from '../services/api';

export default function Dashboard() {
    const [stats, setStats] = useState(null);
    const [leads, setLeads] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [statsRes, leadsRes] = await Promise.all([
                leadsAPI.getStats(),
                leadsAPI.getAll({ limit: 5 })
            ]);
            setStats(statsRes.data);
            setLeads(leadsRes.data);
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
        }
    };

    const chartData = [
        { name: 'Mon', leads: 45, sales: 2400, visitors: 4500 },
        { name: 'Tue', leads: 52, sales: 3000, visitors: 5200 },
        { name: 'Wed', leads: 38, sales: 2000, visitors: 3800 },
        { name: 'Thu', leads: 65, sales: 2780, visitors: 6100 },
        { name: 'Fri', leads: 48, sales: 1890, visitors: 4800 },
        { name: 'Sat', leads: 35, sales: 2390, visitors: 3500 },
        { name: 'Sun', leads: 58, sales: 3490, visitors: 5800 },
    ];

    const activities = [
        { id: 1, user: 'Sarah Smith', action: 'became a new client', time: '2 mins ago', icon: Users, color: '#4ade80' },
        { id: 2, user: 'John Doe', action: 'opened an email', time: '15 mins ago', icon: Bell, color: '#fbbf24' },
        { id: 3, user: 'System', action: 'generated 5 new leads', time: '1 hour ago', icon: Zap, color: '#f472b6' },
        { id: 4, user: 'Mike Wilson', action: 'scheduled a meeting', time: '2 hours ago', icon: Calendar, color: '#60a5fa' },
    ];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass-card" style={{ padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <p style={{ fontWeight: 600, marginBottom: '8px', fontSize: '0.9rem' }}>{label}</p>
                    {payload.map((pld, index) => (
                        <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: pld.color, marginBottom: '4px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: pld.color }}></div>
                            {pld.name}: {pld.value}
                        </div>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="dashboard-frame">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                <div>
                    <h2 className="dashboard-title-cursive" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
                        Dashboard
                    </h2>
                    <p className="text-gray" style={{ fontSize: '0.9rem' }}>Here's what's happening with your projects today.</p>
                </div>
                <div className="glass-card" style={{ padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 10px #4ade80' }}></div>
                    Live Updates
                </div>
            </div>

            {/* Stats Row with Glassmorphism */}
            <div className="stats-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                <div className="glass-card" style={{ padding: '24px', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(74, 222, 128, 0.2) 0%, rgba(0,0,0,0) 70%)' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                        <div style={{ padding: '12px', background: 'rgba(74, 222, 128, 0.1)', borderRadius: '12px', color: '#4ade80' }}>
                            <Users size={24} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#4ade80', background: 'rgba(74, 222, 128, 0.1)', padding: '4px 8px', borderRadius: '12px' }}>
                            <ArrowUpRight size={14} /> +12%
                        </div>
                    </div>
                    <div>
                        <div className="text-gray" style={{ fontSize: '0.9rem', marginBottom: '4px' }}>Total Leads</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>{stats?.total || 1234}</div>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '24px', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(250, 216, 93, 0.2) 0%, rgba(0,0,0,0) 70%)' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                        <div style={{ padding: '12px', background: 'rgba(250, 216, 93, 0.1)', borderRadius: '12px', color: '#FAD85D' }}>
                            <Zap size={24} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#FAD85D', background: 'rgba(250, 216, 93, 0.1)', padding: '4px 8px', borderRadius: '12px' }}>
                            <ArrowUpRight size={14} /> +5%
                        </div>
                    </div>
                    <div>
                        <div className="text-gray" style={{ fontSize: '0.9rem', marginBottom: '4px' }}>Hot Leads</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>{stats?.hot || 89}</div>
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '24px', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(244, 114, 182, 0.2) 0%, rgba(0,0,0,0) 70%)' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                        <div style={{ padding: '12px', background: 'rgba(244, 114, 182, 0.1)', borderRadius: '12px', color: '#f472b6' }}>
                            <Activity size={24} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#f87171', background: 'rgba(248, 113, 113, 0.1)', padding: '4px 8px', borderRadius: '12px' }}>
                            <ArrowDownRight size={14} /> -2%
                        </div>
                    </div>
                    <div>
                        <div className="text-gray" style={{ fontSize: '0.9rem', marginBottom: '4px' }}>Conversion Rate</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>24.8%</div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="dashboard-grid" style={{ gridTemplateColumns: '2fr 1fr' }}>

                {/* Left Column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* Main Chart */}
                    <div className="glass-card flex-card" style={{ height: '400px', padding: '24px', borderRadius: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Revenue Analytics</h3>
                                <p className="text-gray" style={{ fontSize: '0.8rem' }}>Sales performance over the last 7 days</p>
                            </div>
                            <div className="glass-card" style={{ padding: '4px', borderRadius: '12px', display: 'flex' }}>
                                <button style={{ padding: '6px 16px', borderRadius: '8px', background: 'var(--accent-primary)', color: 'black', border: 'none', fontSize: '0.8rem', fontWeight: 600 }}>Weekly</button>
                                <button style={{ padding: '6px 16px', borderRadius: '8px', background: 'transparent', color: 'var(--text-gray)', border: 'none', fontSize: '0.8rem' }}>Monthly</button>
                            </div>
                        </div>
                        <div className="chart-container">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#FAD85D" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#FAD85D" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#00E5FF" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                    <XAxis dataKey="name" stroke="#666" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} dy={10} />
                                    <YAxis stroke="#666" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }} />
                                    <Area type="monotone" dataKey="sales" stroke="#FAD85D" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                                    <Area type="monotone" dataKey="visitors" stroke="#00E5FF" strokeWidth={3} fillOpacity={1} fill="url(#colorVisitors)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Quick Transfer / Action Area */}
                    <div className="glass-card" style={{ padding: '24px', borderRadius: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        <div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px' }}>Quick Actions</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                                <button className="btn-secondary" style={{ padding: '16px', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', height: '100px' }}>
                                    <Users size={24} color="#FAD85D" />
                                    <span>Add Lead</span>
                                </button>
                                <button className="btn-secondary" style={{ padding: '16px', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', height: '100px' }}>
                                    <Zap size={24} color="#00E5FF" />
                                    <span>Run Scoring</span>
                                </button>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <div style={{ background: 'linear-gradient(135deg, #FAD85D 0%, #FFC107 100%)', borderRadius: '16px', padding: '20px', color: '#000', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', right: '-10px', bottom: '-10px', opacity: 0.2 }}>
                                    <Zap size={80} color="#000" />
                                </div>
                                <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '4px' }}>AI Pro Tip</div>
                                <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>Focus on 'Tech' leads today.</div>
                                <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>Conversion probability is +15% higher for technology sector leads based on recent trends.</p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Right Column - Unified Vertical Card */}
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div className="glass-card" style={{
                        flex: 1,
                        padding: '24px',
                        borderRadius: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '24px'
                    }}>
                        {/* Header Section */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                            <div style={{
                                width: '48px', height: '48px', borderRadius: '12px',
                                background: 'linear-gradient(135deg, #FAD85D 0%, #FF9A9E 100%)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <Activity size={24} color="#000" />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Platform Stats</h3>
                                <p className="text-gray" style={{ fontSize: '0.8rem' }}>(Real-time)</p>
                            </div>
                        </div>

                        {/* Pie Chart Section */}
                        <div style={{ height: '220px', position: 'relative' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={[
                                            { name: 'Facebook', value: 400, fill: '#FF9A9E' },
                                            { name: 'Youtube', value: 300, fill: '#00E5FF' },
                                            { name: 'Instagram', value: 300, fill: '#f472b6' },
                                            { name: 'Website', value: 200, fill: '#FAD85D' },
                                        ]}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={0}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        <Cell key="cell-0" fill="#FF9A9E" />
                                        <Cell key="cell-1" fill="#00E5FF" />
                                        <Cell key="cell-2" fill="#f472b6" />
                                        <Cell key="cell-3" fill="#bef264" />
                                    </Pie>
                                    <Legend
                                        layout="vertical"
                                        verticalAlign="middle"
                                        align="right"
                                        iconType="square"
                                        iconSize={10}
                                        wrapperStyle={{ fontSize: '0.75rem' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div style={{ position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)', background: '#fff', color: '#000', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 600 }}>
                                $ 10k
                            </div>
                        </div>
                        <p className="text-gray" style={{ textAlign: 'center', fontSize: '0.8rem', marginTop: '-20px' }}>Distributions of sales across platform</p>

                        {/* Date Picker */}
                        <div style={{ background: '#333', padding: '10px 16px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                                <Calendar size={16} /> 05th - 12th Jan
                            </div>
                            <ChevronDown size={16} />
                        </div>

                        {/* Stats List */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {[
                                { label: 'Total Intake', value: '1500k', change: null },
                                { label: 'New Customers', value: '7k', change: '+1k' },
                                { label: 'Repeat Customers', value: '1.5k', change: null },
                                { label: 'Total Revenue', value: '130k', change: null },
                            ].map((item, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                    <span className="text-gray">{item.label}</span>
                                    <div style={{ display: 'flex', gap: '8px', fontWeight: 600 }}>
                                        <span>{item.value}</span>
                                        {item.change && <span style={{ color: '#4ade80' }}>{item.change}</span>}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '8px 0' }}></div>

                        {/* Visitors Progress */}
                        <div>
                            <div style={{ marginBottom: '16px' }}>
                                <div className="text-gray" style={{ fontSize: '0.8rem', marginBottom: '4px' }}>Online Visitors</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '8px' }}>20k</div>
                                <div className="progress-container" style={{ height: '6px', background: 'rgba(255,255,255,0.1)' }}>
                                    <div className="progress-bar-fill" style={{ width: '70%', background: '#818cf8' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="text-gray" style={{ fontSize: '0.8rem', marginBottom: '4px' }}>Offline Visitors</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '8px' }}>7k</div>
                                <div className="progress-container" style={{ height: '6px', background: 'rgba(255,255,255,0.1)' }}>
                                    <div className="progress-bar-fill" style={{ width: '40%', background: '#a78bfa' }}></div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
