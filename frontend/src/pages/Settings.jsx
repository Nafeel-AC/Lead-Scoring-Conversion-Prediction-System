import { useState } from 'react';
import {
    User,
    Bell,
    Key,
    Database,
    Palette,
    Shield,
    Mail,
    Smartphone,
    Globe,
    Save,
    Download,
    Trash2,
    Eye,
    EyeOff,
    Brain,
    CreditCard,
    MessageSquare,
    TrendingUp
} from 'lucide-react';

export default function Settings() {
    const [activeTab, setActiveTab] = useState('profile');
    const [showApiKey, setShowApiKey] = useState(false);
    const [formData, setFormData] = useState({
        fullName: 'Uroos Fatima',
        email: 'uroos.design@gmail.com',
        company: 'Sales ML Agent',
        phone: '+1 (555) 123-4567',
        apiKey: 'sk_live_51JxY2qF3v8h9k...',
        emailNotifications: true,
        pushNotifications: false,
        weeklyReports: true
    });

    const tabs = [
        { id: 'profile', name: 'Profile', icon: User },
        { id: 'notifications', name: 'Notifications', icon: Bell },
        { id: 'integrations', name: 'Integrations', icon: Database },
        { id: 'security', name: 'Security', icon: Shield },
    ];

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    return (
        <div style={{ paddingBottom: '40px' }}>
            {/* Header */}
            <div className="section-header" style={{ marginBottom: 32 }}>
                <div>
                    <h2 className="dashboard-title-fancy" style={{ textAlign: 'left', fontSize: '2rem', margin: 0 }}>Settings</h2>
                    <p className="text-gray" style={{ marginTop: 8 }}>Manage your account and application preferences</p>
                </div>
                <button className="btn btn-primary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Save size={16} /> Save Changes
                </button>
            </div>

            {/* Tab Navigation */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', borderBottom: '1px solid #333', paddingBottom: '0' }}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '12px 20px',
                            background: 'transparent',
                            border: 'none',
                            color: activeTab === tab.id ? 'var(--accent-primary)' : 'var(--text-gray)',
                            borderBottom: activeTab === tab.id ? '2px solid var(--accent-primary)' : '2px solid transparent',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            fontWeight: activeTab === tab.id ? 600 : 400,
                            fontSize: '0.9rem'
                        }}
                    >
                        <tab.icon size={18} />
                        {tab.name}
                    </button>
                ))}
            </div>

            {/* Profile Tab */}
            {activeTab === 'profile' && (
                <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <div className="glass-card" style={{ padding: '24px', borderRadius: '16px' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '24px' }}>Personal Information</h3>

                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                className="input"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="input"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Company</label>
                            <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleInputChange}
                                className="input"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="input"
                            />
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '24px', borderRadius: '16px' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '24px' }}>Profile Picture</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                            <div style={{
                                width: '120px', height: '120px', borderRadius: '50%', overflow: 'hidden',
                                border: '3px solid var(--accent-primary)', padding: '4px'
                            }}>
                                <img
                                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                                    alt="Profile"
                                    style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button className="btn btn-primary" style={{ fontSize: '0.8rem' }}>
                                    <Download size={14} /> Upload New
                                </button>
                                <button className="btn btn-secondary" style={{ fontSize: '0.8rem' }}>
                                    <Trash2 size={14} /> Remove
                                </button>
                            </div>
                            <p className="text-gray" style={{ fontSize: '0.75rem', textAlign: 'center' }}>
                                Recommended: Square image, at least 400x400px
                            </p>
                        </div>

                        <div style={{ marginTop: '32px', padding: '16px', background: 'rgba(250, 216, 93, 0.1)', borderRadius: '12px', border: '1px solid rgba(250, 216, 93, 0.3)' }}>
                            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px', color: 'var(--accent-primary)' }}>Account Status</h4>
                            <p className="text-gray" style={{ fontSize: '0.8rem' }}>Your account is active and verified</p>
                            <div style={{ marginTop: '12px', display: 'flex', gap: '12px' }}>
                                <div style={{ flex: 1, textAlign: 'center' }}>
                                    <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>234</div>
                                    <div className="text-gray" style={{ fontSize: '0.7rem' }}>Leads</div>
                                </div>
                                <div style={{ flex: 1, textAlign: 'center' }}>
                                    <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>89</div>
                                    <div className="text-gray" style={{ fontSize: '0.7rem' }}>Emails Sent</div>
                                </div>
                                <div style={{ flex: 1, textAlign: 'center' }}>
                                    <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>12</div>
                                    <div className="text-gray" style={{ fontSize: '0.7rem' }}>Days Active</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
                <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', maxWidth: '800px' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '24px' }}>Notification Preferences</h3>

                    {[
                        { name: 'emailNotifications', label: 'Email Notifications', desc: 'Receive email updates about your leads and campaigns', icon: Mail },
                        { name: 'pushNotifications', label: 'Push Notifications', desc: 'Get instant alerts for important events', icon: Smartphone },
                        { name: 'weeklyReports', label: 'Weekly Reports', desc: 'Receive a summary of your weekly performance', icon: Globe }
                    ].map(item => (
                        <div key={item.name} style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '16px', marginBottom: '12px', borderRadius: '12px',
                            background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{
                                    padding: '10px', borderRadius: '10px',
                                    background: 'rgba(250, 216, 93, 0.1)', color: 'var(--accent-primary)'
                                }}>
                                    <item.icon size={20} />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 500, marginBottom: '4px' }}>{item.label}</div>
                                    <div className="text-gray" style={{ fontSize: '0.8rem' }}>{item.desc}</div>
                                </div>
                            </div>
                            <label style={{
                                position: 'relative', display: 'inline-block', width: '50px', height: '24px',
                                cursor: 'pointer'
                            }}>
                                <input
                                    type="checkbox"
                                    name={item.name}
                                    checked={formData[item.name]}
                                    onChange={handleInputChange}
                                    style={{ opacity: 0, width: 0, height: 0 }}
                                />
                                <span style={{
                                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                                    background: formData[item.name] ? 'var(--accent-primary)' : '#3f3f46',
                                    borderRadius: '24px', transition: '0.3s',
                                    cursor: 'pointer'
                                }}>
                                    <span style={{
                                        position: 'absolute', content: '', height: '18px', width: '18px',
                                        left: formData[item.name] ? '28px' : '3px', bottom: '3px',
                                        background: 'white', borderRadius: '50%', transition: '0.3s'
                                    }}></span>
                                </span>
                            </label>
                        </div>
                    ))}
                </div>
            )}

            {/* Integrations Tab */}
            {activeTab === 'integrations' && (
                <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                    {[
                        { name: 'OpenAI', status: 'Connected', icon: Brain, color: '#10a37f' },
                        { name: 'Supabase', status: 'Connected', icon: Database, color: '#3ecf8e' },
                        { name: 'Stripe', status: 'Not Connected', icon: CreditCard, color: '#635bff' },
                        { name: 'SendGrid', status: 'Not Connected', icon: Mail, color: '#1a82e2' },
                        { name: 'Slack', status: 'Not Connected', icon: MessageSquare, color: '#4a154b' },
                        { name: 'Google Analytics', status: 'Not Connected', icon: TrendingUp, color: '#e37400' },
                    ].map(integration => (
                        <div key={integration.name} className="glass-card" style={{
                            padding: '24px', borderRadius: '16px', textAlign: 'center',
                            border: integration.status === 'Connected' ? '1px solid rgba(74, 222, 128, 0.3)' : '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <div style={{
                                display: 'inline-flex',
                                padding: '16px',
                                borderRadius: '16px',
                                background: `${integration.color}15`,
                                marginBottom: '16px',
                                border: `1px solid ${integration.color}30`
                            }}>
                                <integration.icon size={32} color={integration.color} />
                            </div>
                            <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '8px' }}>{integration.name}</h4>
                            <div style={{
                                fontSize: '0.75rem', padding: '4px 12px', borderRadius: '12px',
                                background: integration.status === 'Connected' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(156, 163, 175, 0.1)',
                                color: integration.status === 'Connected' ? '#4ade80' : '#9ca3af',
                                display: 'inline-block', marginBottom: '16px'
                            }}>
                                {integration.status}
                            </div>
                            <button className={integration.status === 'Connected' ? 'btn btn-secondary' : 'btn btn-primary'}
                                style={{ width: '100%', fontSize: '0.8rem' }}>
                                {integration.status === 'Connected' ? 'Disconnect' : 'Connect'}
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
                <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <div className="glass-card" style={{ padding: '24px', borderRadius: '16px' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '24px' }}>Change Password</h3>

                        <div className="form-group">
                            <label className="form-label">Current Password</label>
                            <input type="password" className="input" placeholder="Enter current password" />
                        </div>

                        <div className="form-group">
                            <label className="form-label">New Password</label>
                            <input type="password" className="input" placeholder="Enter new password" />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Confirm New Password</label>
                            <input type="password" className="input" placeholder="Confirm new password" />
                        </div>

                        <button className="btn btn-primary" style={{ width: '100%' }}>
                            Update Password
                        </button>
                    </div>

                    <div className="glass-card" style={{ padding: '24px', borderRadius: '16px' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '24px' }}>API Key</h3>
                        <p className="text-gray" style={{ fontSize: '0.85rem', marginBottom: '16px' }}>
                            Use this key to authenticate API requests to your account
                        </p>

                        <div className="form-group">
                            <label className="form-label">Your API Key</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showApiKey ? 'text' : 'password'}
                                    value={formData.apiKey}
                                    className="input"
                                    readOnly
                                    style={{ paddingRight: '40px' }}
                                />
                                <button
                                    onClick={() => setShowApiKey(!showApiKey)}
                                    className="btn-icon"
                                    style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)' }}
                                >
                                    {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                            <button className="btn btn-secondary" style={{ flex: 1 }}>
                                <Key size={14} /> Regenerate
                            </button>
                            <button className="btn btn-primary" style={{ flex: 1 }}>
                                <Download size={14} /> Copy
                            </button>
                        </div>

                        <div style={{
                            marginTop: '24px', padding: '16px', borderRadius: '12px',
                            background: 'rgba(248, 113, 113, 0.1)', border: '1px solid rgba(248, 113, 113, 0.3)'
                        }}>
                            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px', color: '#f87171' }}>
                                Danger Zone
                            </h4>
                            <p className="text-gray" style={{ fontSize: '0.8rem', marginBottom: '12px' }}>
                                Once you delete your account, there is no going back.
                            </p>
                            <button className="btn-secondary" style={{
                                background: 'rgba(248, 113, 113, 0.2)', color: '#f87171',
                                width: '100%', fontSize: '0.8rem'
                            }}>
                                <Trash2 size={14} /> Delete Account
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
