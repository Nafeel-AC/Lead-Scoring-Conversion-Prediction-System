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
    Legend,
    ComposedChart,
    Line,
    RadialBarChart,
    RadialBar
} from 'recharts';
import { Download, Calendar, Filter, TrendingUp, Users, Target, Activity, Zap, MousePointer } from 'lucide-react';

export default function Analytics() {
    // Mock Data
    const growthData = [
        { name: 'Mon', leads: 45, conversion: 24, rate: 53 },
        { name: 'Tue', leads: 52, conversion: 30, rate: 57 },
        { name: 'Wed', leads: 38, conversion: 20, rate: 52 },
        { name: 'Thu', leads: 65, conversion: 45, rate: 69 },
        { name: 'Fri', leads: 48, conversion: 28, rate: 58 },
        { name: 'Sat', leads: 35, conversion: 18, rate: 51 },
        { name: 'Sun', leads: 58, conversion: 38, rate: 65 },
    ];

    const sourceData = [
        { name: 'Direct', value: 35, fill: '#FAD85D' },
        { name: 'Social', value: 25, fill: '#00E5FF' },
        { name: 'Referral', value: 20, fill: '#FF9A9E' },
        { name: 'Organic', value: 20, fill: '#A1A1AA' },
    ];

    const kpiData = [
        { name: 'Quality', uv: 31.47, pv: 2400, fill: '#8884d8' },
        { name: 'Speed', uv: 26.69, pv: 4567, fill: '#83a6ed' },
        { name: 'Volume', uv: 15.69, pv: 1398, fill: '#8dd1e1' },
        { name: 'Cost', uv: 8.22, pv: 9800, fill: '#82ca9d' }
    ];

    const stats = [
        { title: 'Conversion Rate', value: '18.2%', change: '+4.5%', icon: TrendingUp, color: '#42e695' },
        { title: 'Total Leads', value: '2,845', change: '+12.3%', icon: Users, color: '#00E5FF' },
        { title: 'Active Deals', value: '142', change: '-2.1%', icon: Target, color: '#FAD85D' },
        { title: 'Engagement Score', value: '8.4', change: '+0.8', icon: Zap, color: '#FF9A9E' },
    ];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass-card" style={{ padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <p style={{ fontWeight: 600, marginBottom: '4px' }}>{label}</p>
                    {payload.map((pld, index) => (
                        <div key={index} style={{ color: pld.color, fontSize: '0.8rem' }}>
                            {pld.name}: {pld.value}
                        </div>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <div style={{ paddingBottom: '40px' }}>
            {/* Header */}
            <div className="section-header" style={{ marginBottom: 32 }}>
                <div>
                    <h2 className="dashboard-title-cursive" style={{ textAlign: 'left', fontSize: '2.5rem', margin: 0 }}>Analytics</h2>
                    <p className="text-gray" style={{ marginTop: 8 }}>Real-time insights on your sales performance</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn btn-secondary glass-card" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <Calendar size={16} /> Last 30 Days
                    </button>
                    <button className="btn btn-primary" style={{ display: 'flex', gap: '8px', alignItems: 'center', boxShadow: '0 0 15px rgba(250, 216, 93, 0.4)' }}>
                        <Download size={16} /> Export Data
                    </button>
                </div>
            </div>

            {/* Top Stats Cards with Glow */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '32px' }}>
                {stats.map((stat, index) => (
                    <div key={index} className="glass-card" style={{
                        padding: '24px',
                        borderRadius: '16px',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'absolute', top: '-20px', right: '-20px',
                            width: '80px', height: '80px', borderRadius: '50%',
                            background: stat.color, filter: 'blur(40px)', opacity: 0.2
                        }}></div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                            <div style={{
                                padding: '12px', borderRadius: '12px',
                                background: `rgba(255,255,255,0.05)`,
                                color: stat.color
                            }}>
                                <stat.icon size={20} />
                            </div>
                            <div style={{
                                fontSize: '0.8rem', fontWeight: 600,
                                color: stat.change.startsWith('+') ? '#4ade80' : '#f87171',
                                background: stat.change.startsWith('+') ? 'rgba(74, 222, 128, 0.1)' : 'rgba(248, 113, 113, 0.1)',
                                padding: '4px 8px', borderRadius: '20px'
                            }}>
                                {stat.change}
                            </div>
                        </div>
                        <div style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '4px' }}>{stat.value}</div>
                        <span className="text-gray" style={{ fontSize: '0.85rem' }}>{stat.title}</span>
                    </div>
                ))}
            </div>

            {/* Main Interactive Chart Section */}
            <div className="dashboard-grid" style={{ marginBottom: '32px', gridTemplateColumns: '2fr 1fr' }}>
                {/* Advanced Composed Chart */}
                <div className="glass-card" style={{ height: '450px', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column' }}>
                    <div className="section-header">
                        <div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Performance Trends</h3>
                            <p className="text-gray" style={{ fontSize: '0.8rem' }}>Leads vs Conversion Rate vs Deals</p>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            {['Week', 'Month', 'Year'].map(t => (
                                <button key={t} style={{
                                    background: t === 'Week' ? 'var(--accent-primary)' : 'rgba(255,255,255,0.05)',
                                    color: t === 'Week' ? 'black' : 'var(--text-gray)',
                                    border: 'none', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600
                                }}>{t}</button>
                            ))}
                        </div>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={growthData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                <defs>
                                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#FAD85D" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#FAD85D" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid stroke="#333" strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" stroke="#666" axisLine={false} tickLine={false} dy={10} />
                                <YAxis stroke="#666" axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                <Area type="monotone" dataKey="leads" name="Total Leads" stroke="#FAD85D" fill="url(#colorLeads)" strokeWidth={3} />
                                <Bar dataKey="conversion" name="Converted" barSize={20} fill="#00E5FF" radius={[4, 4, 0, 0]} />
                                <Line type="monotone" dataKey="rate" name="Success Rate" stroke="#FF9A9E" strokeWidth={3} dot={{ r: 4, fill: '#FF9A9E', strokeWidth: 2, stroke: '#fff' }} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Unique Radial Bar Chart */}
                <div className="glass-card" style={{ height: '450px', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column' }}>
                    <div className="section-header">
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Traffic Sources</h3>
                    </div>
                    <div className="chart-container" style={{ position: 'relative' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="70%" barSize={20} data={sourceData}>
                                <RadialBar
                                    label={{ position: 'insideStart', fill: '#fff' }}
                                    background={{ fill: '#333' }}
                                    clockWise
                                    dataKey="value"
                                    cornerRadius={10}
                                />
                                <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
                                <Tooltip content={<CustomTooltip />} />
                            </RadialBarChart>
                        </ResponsiveContainer>
                        {/* Center Icon */}
                        <div style={{
                            position: 'absolute', top: '50%', left: '42%', transform: 'translate(-50%, -50%)',
                            pointerEvents: 'none', color: 'var(--text-gray)'
                        }}>
                            <MousePointer size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Section - Detailed Stats */}
            <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', height: '300px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>Top Industries</h3>
                    {['Technology', 'Healthcare', 'Finance', 'Education', 'Retail'].map((ind, i) => (
                        <div key={ind} style={{ marginBottom: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                                <span>{ind}</span>
                                <span style={{ fontWeight: 600 }}>{85 - i * 12}%</span>
                            </div>
                            <div className="progress-container" style={{ height: '6px' }}>
                                <div className="progress-bar-fill" style={{
                                    width: `${85 - i * 12}%`,
                                    background: i % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-cyan)'
                                }}></div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', height: '300px', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>User Activity Breakdown</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={[
                                    { name: 'Mobile', value: 400, fill: '#0088FE' },
                                    { name: 'Desktop', value: 300, fill: '#00C49F' },
                                    { name: 'Tablet', value: 100, fill: '#FFBB28' }
                                ]}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                            >
                                <Cell key="cell-0" fill="#FAD85D" />
                                <Cell key="cell-1" fill="#00E5FF" />
                                <Cell key="cell-2" fill="#FF9A9E" />
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', height: '300px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>Recent Alerts</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[
                            { text: 'High value lead detected: Acme Corp', time: '2h ago', type: 'hot' },
                            { text: 'Conversion rate dropped below 15%', time: '5h ago', type: 'cold' },
                            { text: 'New campaign "Summer Sale" started', time: '1d ago', type: 'warm' },
                            { text: 'Weekly report generated ready', time: '1d ago', type: 'neutral' }
                        ].map((alert, i) => (
                            <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <div style={{
                                    width: '8px', height: '8px', borderRadius: '50%',
                                    background: alert.type === 'hot' ? '#4ade80' : alert.type === 'cold' ? '#f87171' : alert.type === 'warm' ? '#fbbf24' : '#9ca3af'
                                }}></div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: '0.85rem' }}>{alert.text}</div>
                                    <div style={{ fontSize: '0.7rem', color: 'var(--text-gray)' }}>{alert.time}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
}
