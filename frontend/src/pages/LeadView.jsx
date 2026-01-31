import { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import {
    ArrowLeft,
    Mail,
    Zap,
    Building2,
    Briefcase,
    Globe,
    Clock,
    MousePointerClick,
    FileText,
    Download,
    Send,
    RefreshCw,
    Copy,
    Check,
    Sparkles
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Cell,
    ReferenceLine
} from 'recharts';
import { leadsAPI, scoringAPI, emailAPI } from '../services/api';

const COLORS = {
    hot: '#ef4444',
    warm: '#f59e0b',
    cold: '#3b82f6',
    positive: '#10b981',
    negative: '#ef4444',
};

export default function LeadView() {
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const [lead, setLead] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'overview');
    const [scoring, setScoring] = useState(false);
    const [shapData, setShapData] = useState([]);

    useEffect(() => { fetchLead(); }, [id]);

    useEffect(() => {
        if (lead?.shap_explanation) {
            const data = Object.entries(lead.shap_explanation).map(([feature, value]) => ({
                feature, value: parseFloat(value.toFixed(4)),
            })).sort((a, b) => Math.abs(b.value) - Math.abs(a.value));
            setShapData(data);
        }
    }, [lead?.shap_explanation]);

    const fetchLead = async () => {
        try {
            setLoading(true);
            const res = await leadsAPI.getById(id);
            setLead(res.data);
        } catch (error) {
            console.error('Failed to fetch lead:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleScore = async () => {
        try {
            setScoring(true);
            await scoringAPI.scoreLead(id);
            await fetchLead();
        } catch (error) {
            console.error('Failed to score lead:', error);
            alert('Failed to score lead. Make sure the ML model is trained.');
        } finally {
            setScoring(false);
        }
    };

    if (loading) {
        return (
            <div>
                <div className="skeleton" style={{ height: 32, width: 200, marginBottom: 24 }}></div>
                <div className="card" style={{ padding: 24 }}>
                    <div className="skeleton" style={{ height: 96, width: '100%' }}></div>
                </div>
            </div>
        );
    }

    if (!lead) {
        return (
            <div className="text-center" style={{ padding: '64px 0' }}>
                <p className="text-gray-500">Lead not found</p>
                <Link to="/leads" className="text-indigo-600" style={{ marginTop: 8, display: 'inline-block' }}>Back to leads</Link>
            </div>
        );
    }

    const scoreColor = lead.score >= 0.7 ? COLORS.hot : lead.score >= 0.4 ? COLORS.warm : COLORS.cold;

    return (
        <div>
            {/* Header */}
            <div className="page-header">
                <Link to="/leads" className="back-btn"><ArrowLeft size={20} /></Link>
                <div className="page-header-content flex-1">
                    <h2 className="page-title">{lead.name}</h2>
                    <p className="page-subtitle">{lead.email}</p>
                </div>
                <div className="flex items-center gap-3">
                    {!lead.score && (
                        <button onClick={handleScore} disabled={scoring} className="btn btn-primary">
                            <Zap size={16} className={scoring ? 'animate-spin' : ''} />
                            {scoring ? 'Scoring...' : 'Score Lead'}
                        </button>
                    )}
                    {lead.classification && (
                        <span className={`badge badge-${lead.classification.toLowerCase()}`} style={{ fontSize: '1rem', padding: '8px 16px' }}>
                            {lead.classification}
                        </span>
                    )}
                </div>
            </div>

            {/* Tabs */}
            <div className="tabs">
                {['overview', 'score', 'email'].map((tab) => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`tab ${activeTab === tab ? 'active' : ''}`}>
                        {tab === 'overview' ? 'Overview' : tab === 'score' ? 'Score Analysis' : 'AI Email'}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
                    {/* Lead Info */}
                    <div className="card card-body">
                        <h3 className="card-title" style={{ marginBottom: 16 }}>Lead Information</h3>
                        <div className="info-grid">
                            <InfoItem icon={Building2} label="Company" value={lead.company} />
                            <InfoItem icon={Briefcase} label="Job Title" value={lead.job_title || 'N/A'} />
                            <InfoItem icon={Globe} label="Industry" value={lead.industry} />
                            <InfoItem icon={Clock} label="Created" value={new Date(lead.created_at).toLocaleDateString()} />
                        </div>
                    </div>

                    {/* Score Card */}
                    <div className="card card-body">
                        <h3 className="card-title" style={{ marginBottom: 16 }}>Lead Score</h3>
                        {lead.score != null ? (
                            <div className="score-circle-container">
                                <div className="score-circle" style={{ background: `conic-gradient(${scoreColor} ${lead.score * 360}deg, #e5e7eb 0deg)` }}>
                                    <div className="score-circle-inner" style={{ color: scoreColor }}>{(lead.score * 100).toFixed(0)}%</div>
                                </div>
                                <p className="text-gray-500">Conversion Probability</p>
                            </div>
                        ) : (
                            <div className="empty-state" style={{ padding: '32px 0' }}>
                                <Sparkles size={48} className="empty-icon" />
                                <p className="text-gray-500">Not scored yet</p>
                                <button onClick={handleScore} className="btn btn-primary" style={{ marginTop: 16 }}>
                                    <Zap size={16} /> Score Now
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Engagement Metrics */}
                    <div className="card card-body" style={{ gridColumn: 'span 2' }}>
                        <h3 className="card-title" style={{ marginBottom: 16 }}>Engagement Metrics</h3>
                        <div className="metrics-grid">
                            <MetricCard icon={MousePointerClick} label="Pages Visited" value={lead.pages_visited || 0} />
                            <MetricCard icon={Clock} label="Time on Site" value={`${(lead.time_on_site || 0).toFixed(1)} min`} />
                            <MetricCard icon={Mail} label="Email Opens" value={lead.email_opens || 0} />
                            <MetricCard icon={MousePointerClick} label="Email Clicks" value={lead.email_clicks || 0} />
                            <MetricCard icon={FileText} label="Form Submissions" value={lead.form_submissions || 0} />
                            <MetricCard icon={Download} label="Downloads" value={lead.downloads || 0} />
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'score' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                    <div className="card card-body">
                        <h3 className="card-title" style={{ marginBottom: 16 }}>Feature Impact (SHAP Values)</h3>
                        {shapData.length > 0 ? (
                            <div style={{ height: 320 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={shapData} layout="vertical">
                                        <XAxis type="number" />
                                        <YAxis dataKey="feature" type="category" width={100} />
                                        <Tooltip formatter={(value) => value.toFixed(4)} />
                                        <ReferenceLine x={0} stroke="#666" />
                                        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                                            {shapData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.value >= 0 ? COLORS.positive : COLORS.negative} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        ) : (
                            <div className="empty-state"><p className="text-gray-500">Score the lead to see SHAP analysis</p></div>
                        )}
                    </div>

                    <div className="card card-body">
                        <h3 className="card-title" style={{ marginBottom: 16 }}>Score Explanation</h3>
                        {shapData.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                {shapData.slice(0, 5).map((item) => (
                                    <div key={item.feature} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: 12, background: 'var(--gray-50)', borderRadius: 8 }}>
                                        <div style={{ width: 8, height: 8, borderRadius: '50%', marginTop: 6, background: item.value >= 0 ? COLORS.positive : COLORS.negative }}></div>
                                        <div>
                                            <p className="font-medium text-gray-900">{item.feature}</p>
                                            <p className="text-sm text-gray-500">
                                                {item.value >= 0 ? 'Positive' : 'Negative'} impact ({item.value >= 0 ? '+' : ''}{(item.value * 100).toFixed(2)}%)
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state"><p className="text-gray-500">Score the lead to see explanation</p></div>
                        )}
                    </div>
                </div>
            )}

            {activeTab === 'email' && <EmailTab lead={lead} onUpdate={fetchLead} />}
        </div>
    );
}

function InfoItem({ icon: Icon, label, value }) {
    return (
        <div className="info-item">
            <div className="info-icon"><Icon size={20} /></div>
            <div>
                <p className="info-label">{label}</p>
                <p className="info-value">{value}</p>
            </div>
        </div>
    );
}

function MetricCard({ icon: Icon, label, value }) {
    return (
        <div className="metric-card">
            <Icon size={20} className="metric-icon" />
            <p className="metric-value">{value}</p>
            <p className="metric-label">{label}</p>
        </div>
    );
}

function EmailTab({ lead, onUpdate }) {
    const [email, setEmail] = useState(lead.ai_email || '');
    const [generating, setGenerating] = useState(false);
    const [saving, setSaving] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleGenerate = async (regenerate = false) => {
        try {
            setGenerating(true);
            const res = await emailAPI.generateEmail(lead.id, regenerate);
            setEmail(`Subject: ${res.data.subject}\n\n${res.data.body}`);
        } catch (error) {
            console.error('Failed to generate email:', error);
            alert('Failed to generate email. Make sure Gemini API key is configured.');
        } finally {
            setGenerating(false);
        }
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            await emailAPI.saveEmail(lead.id, email);
            onUpdate();
        } catch (error) {
            console.error('Failed to save email:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="card">
            <div className="card-header">
                <h3 className="card-title">AI-Generated Email</h3>
                <div className="flex items-center gap-2">
                    <button onClick={() => handleGenerate(true)} disabled={generating} className="btn btn-secondary">
                        <RefreshCw size={16} className={generating ? 'animate-spin' : ''} />
                        {generating ? 'Generating...' : 'Regenerate'}
                    </button>
                    {email && (
                        <>
                            <button onClick={handleCopy} className="btn btn-secondary">
                                {copied ? <Check size={16} /> : <Copy size={16} />}
                                {copied ? 'Copied!' : 'Copy'}
                            </button>
                            <button onClick={handleSave} disabled={saving} className="btn btn-primary">
                                <Send size={16} /> {saving ? 'Saving...' : 'Save Draft'}
                            </button>
                        </>
                    )}
                </div>
            </div>

            <div className="card-body">
                {email ? (
                    <textarea value={email} onChange={(e) => setEmail(e.target.value)} className="email-editor" placeholder="Email content..." />
                ) : (
                    <div className="empty-state">
                        <Mail size={64} className="empty-icon" />
                        <p className="empty-title">No email draft yet</p>
                        <p className="empty-text">Generate a personalized email for this lead</p>
                        <button onClick={() => handleGenerate(false)} disabled={generating} className="btn btn-primary" style={{ marginTop: 16 }}>
                            <Sparkles size={16} /> {generating ? 'Generating...' : 'Generate Email'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
