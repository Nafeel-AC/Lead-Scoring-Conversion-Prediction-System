import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    Plus,
    Search,
    Filter,
    Zap,
    Mail,
    Trash2,
    Eye,
    Sparkles,
    X,
    Upload
} from 'lucide-react';
import { leadsAPI, scoringAPI } from '../services/api';

const COLORS = {
    hot: '#ef4444',
    warm: '#f59e0b',
    cold: '#3b82f6',
};

export default function Leads() {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [scoring, setScoring] = useState(null);
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef(null);

    useEffect(() => {
        fetchLeads();
    }, [filter, search]);

    const fetchLeads = async () => {
        try {
            setLoading(true);
            const params = {};
            if (filter !== 'all') params.classification = filter;
            if (search) params.search = search;

            const res = await leadsAPI.getAll(params);
            setLeads(res.data);
        } catch (error) {
            console.error('Failed to fetch leads:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleScoreLead = async (leadId) => {
        try {
            setScoring(leadId);
            await scoringAPI.scoreLead(leadId);
            await fetchLeads();
        } catch (error) {
            console.error('Failed to score lead:', error);
            alert('Failed to score lead. Make sure the ML model is trained.');
        } finally {
            setScoring(null);
        }
    };

    const handleDeleteLead = async (leadId) => {
        if (!confirm('Are you sure you want to delete this lead?')) return;
        try {
            await leadsAPI.delete(leadId);
            await fetchLeads();
        } catch (error) {
            console.error('Failed to delete lead:', error);
        }
    };

    const handleScoreAll = async () => {
        try {
            setScoring('all');
            await scoringAPI.scoreBatch();
            await fetchLeads();
        } catch (error) {
            console.error('Failed to score leads:', error);
            alert('Failed to score leads. Make sure the ML model is trained.');
        } finally {
            setScoring(null);
        }
    };

    const handleCSVUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        if (!file.name.endsWith('.csv')) {
            alert('Please upload a CSV file');
            return;
        }

        try {
            setUploading(true);
            const response = await leadsAPI.uploadCSV(file);
            const { imported, failed, errors } = response.data;

            let message = `Import completed!\n${imported} leads imported successfully.`;
            if (failed > 0) {
                message += `\n${failed} leads failed.`;
                if (errors && errors.length > 0) {
                    message += `\n\nFirst errors:\n${errors.join('\n')}`;
                }
            }

            alert(message);
            await fetchLeads();
            event.target.value = '';
        } catch (error) {
            console.error('Failed to upload CSV:', error);
            alert('Failed to upload CSV file. Please check the format and try again.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div>
            {/* Header */}
            {/* Header */}
            <div className="section-header" style={{ marginBottom: 24 }}>
                <div>
                    <h2 className="dashboard-title-cursive" style={{ fontSize: '2.5rem' }}>Leads</h2>
                    <p className="text-gray" style={{ marginTop: 4 }}>Manage and score your leads</p>
                </div>
                <div className="flex items-center gap-4">
                    <input
                        type="file"
                        ref={fileInputRef}
                        accept=".csv"
                        onChange={handleCSVUpload}
                        style={{ display: 'none' }}
                    />
                    <button onClick={handleScoreAll} disabled={scoring === 'all'} className="btn btn-secondary">
                        <Zap size={16} className={scoring === 'all' ? 'animate-spin' : ''} />
                        {scoring === 'all' ? 'Scoring...' : 'Score All'}
                    </button>
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className="btn btn-secondary"
                    >
                        <Upload size={16} className={uploading ? 'animate-spin' : ''} />
                        {uploading ? 'Uploading...' : 'Import CSV'}
                    </button>
                    <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
                        <Plus size={16} />
                        Add Lead
                    </button>
                </div>
            </div>

            {/* Filters */}
            {/* Filters */}
            <div className="card filters-bar">
                <div style={{ position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-gray)' }} />
                    <input
                        type="text"
                        placeholder="Search by name, email, or company..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input"
                        style={{ paddingLeft: 40 }}
                    />
                </div>

                <div className="filter-buttons">
                    <Filter size={16} style={{ color: 'var(--text-gray)' }} />
                    {['all', 'Hot', 'Warm', 'Cold'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`filter-btn ${filter === f ? 'active' : ''}`}
                        >
                            {f === 'all' ? 'All' : f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Leads Table */}
            <div className="card">
                <table>
                    <thead>
                        <tr>
                            <th>Lead</th>
                            <th>Company</th>
                            <th>Industry</th>
                            <th>Engagement</th>
                            <th>Score</th>
                            <th>Status</th>
                            <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            [...Array(5)].map((_, i) => (
                                <tr key={i}>
                                    <td><div className="skeleton" style={{ height: 40, width: 200 }}></div></td>
                                    <td><div className="skeleton" style={{ height: 16, width: 100 }}></div></td>
                                    <td><div className="skeleton" style={{ height: 16, width: 80 }}></div></td>
                                    <td><div className="skeleton" style={{ height: 16, width: 120 }}></div></td>
                                    <td><div className="skeleton" style={{ height: 16, width: 60 }}></div></td>
                                    <td><div className="skeleton" style={{ height: 24, width: 60, borderRadius: 999 }}></div></td>
                                    <td><div className="skeleton" style={{ height: 32, width: 100 }}></div></td>
                                </tr>
                            ))
                        ) : leads.length === 0 ? (
                            <tr>
                                <td colSpan={7}>
                                    <div className="empty-state" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 0' }}>
                                        <p className="empty-title" style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px' }}>No leads found</p>
                                        <p className="empty-text" style={{ color: 'var(--text-gray)', marginBottom: '16px' }}>
                                            {search || filter !== 'all' ? 'Try adjusting your search or filters' : 'Add your first lead to get started'}
                                        </p>
                                        {!search && filter === 'all' && (
                                            <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
                                                <Plus size={16} /> Add Lead
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            leads.map((lead) => (
                                <tr key={lead.id}>
                                    <td>
                                        <div className="lead-info">
                                            <div className="lead-avatar">
                                                {lead.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                            </div>
                                            <div>
                                                <p className="lead-name">{lead.name}</p>
                                                <p className="lead-email">{lead.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <p className="text-gray-900">{lead.company}</p>
                                        <p className="text-gray-500 text-sm">{lead.job_title}</p>
                                    </td>
                                    <td className="text-gray-600">{lead.industry}</td>
                                    <td>
                                        <div className="text-xs text-gray-500">
                                            {lead.pages_visited || 0} pages • {lead.email_opens || 0} opens
                                        </div>
                                    </td>
                                    <td>
                                        {lead.score != null ? (
                                            <div className="score-bar-container">
                                                <div className="score-bar">
                                                    <div
                                                        className="score-bar-fill"
                                                        style={{
                                                            width: `${lead.score * 100}%`,
                                                            backgroundColor: lead.score >= 0.7 ? COLORS.hot : lead.score >= 0.4 ? COLORS.warm : COLORS.cold
                                                        }}
                                                    ></div>
                                                </div>
                                                <span className="score-text">{(lead.score * 100).toFixed(0)}%</span>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => handleScoreLead(lead.id)}
                                                disabled={scoring === lead.id}
                                                className="text-indigo-600 text-sm font-medium flex items-center gap-1"
                                                style={{ background: 'none', border: 'none', padding: 0 }}
                                            >
                                                <Zap size={14} className={scoring === lead.id ? 'animate-spin' : ''} />
                                                {scoring === lead.id ? 'Scoring...' : 'Score'}
                                            </button>
                                        )}
                                    </td>
                                    <td>
                                        {lead.classification ? (
                                            <span className={`badge badge-${lead.classification.toLowerCase()}`}>{lead.classification}</span>
                                        ) : (
                                            <span className="badge badge-pending">Pending</span>
                                        )}
                                    </td>
                                    <td>
                                        <div className="actions">
                                            <Link to={`/leads/${lead.id}`} className="btn-icon" title="View details">
                                                <Eye size={16} />
                                            </Link>
                                            <Link to={`/leads/${lead.id}?tab=email`} className="btn-icon" title="Generate email">
                                                <Mail size={16} />
                                            </Link>
                                            <button onClick={() => handleDeleteLead(lead.id)} className="btn-icon" title="Delete" style={{ color: 'var(--red)' }}>
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {showAddModal && (
                <AddLeadModal onClose={() => setShowAddModal(false)} onSuccess={() => { setShowAddModal(false); fetchLeads(); }} />
            )}
        </div>
    );
}

function AddLeadModal({ onClose, onSuccess }) {
    const [formData, setFormData] = useState({
        name: '', email: '', company: '', job_title: '', industry: 'Technology',
        pages_visited: 0, time_on_site: 0, email_opens: 0, email_clicks: 0, form_submissions: 0, downloads: 0,
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            await leadsAPI.create(formData);
            onSuccess();
        } catch (error) {
            console.error('Failed to create lead:', error);
            alert('Failed to create lead. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h3 className="modal-title">Add New Lead</h3>
                    <button onClick={onClose} className="btn-icon"><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-grid">
                            <div className="form-group">
                                <label className="form-label">Name *</label>
                                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input" placeholder="John Doe" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email *</label>
                                <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input" placeholder="john@example.com" />
                            </div>
                        </div>

                        <div className="form-grid">
                            <div className="form-group">
                                <label className="form-label">Company *</label>
                                <input type="text" required value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="input" placeholder="Acme Inc" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Job Title</label>
                                <input type="text" value={formData.job_title} onChange={(e) => setFormData({ ...formData, job_title: e.target.value })} className="input" placeholder="Marketing Manager" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Industry</label>
                            <select value={formData.industry} onChange={(e) => setFormData({ ...formData, industry: e.target.value })} className="input">
                                {['Technology', 'Finance', 'Healthcare', 'Retail', 'Manufacturing', 'Education'].map((ind) => (
                                    <option key={ind} value={ind}>{ind}</option>
                                ))}
                            </select>
                        </div>

                        <div style={{ borderTop: '1px solid var(--gray-200)', paddingTop: 16, marginTop: 16 }}>
                            <p className="form-label" style={{ marginBottom: 12 }}>Engagement Metrics</p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                                {[
                                    { key: 'pages_visited', label: 'Pages Visited' },
                                    { key: 'time_on_site', label: 'Time on Site (min)' },
                                    { key: 'email_opens', label: 'Email Opens' },
                                    { key: 'email_clicks', label: 'Email Clicks' },
                                    { key: 'form_submissions', label: 'Form Submissions' },
                                    { key: 'downloads', label: 'Downloads' },
                                ].map(({ key, label }) => (
                                    <div key={key}>
                                        <label className="text-xs text-gray-500" style={{ display: 'block', marginBottom: 4 }}>{label}</label>
                                        <input type="number" min="0" value={formData[key]} onChange={(e) => setFormData({ ...formData, [key]: parseFloat(e.target.value) || 0 })} className="input" style={{ fontSize: '0.875rem' }} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
                        <button type="submit" disabled={loading} className="btn btn-primary">{loading ? 'Creating...' : 'Create Lead'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
