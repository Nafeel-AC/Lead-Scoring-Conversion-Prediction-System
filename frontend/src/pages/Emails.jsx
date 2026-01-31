import { useState, useEffect } from 'react';
import {
    Plus,
    Search,
    Filter,
    Mail,
    Edit3,
    Trash2,
    Loader,
    Send
} from 'lucide-react';
import { leadsAPI } from '../services/api';
import { sendLeadEmail } from '../services/emailService';

export default function Emails() {
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [emails, setEmails] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sendingEmail, setSendingEmail] = useState(null);

    const handleSendEmail = async (leadId, email) => {
        if (!confirm(`Send email to ${email.recipient}?`)) return;

        try {
            setSendingEmail(leadId);
            // Get full lead data to send
            const leadResponse = await leadsAPI.getById(leadId);
            const lead = leadResponse.data;

            // Send email via EmailJS
            await sendLeadEmail(lead, lead.ai_email);

            alert(`Email sent successfully to ${email.recipient}!`);
            await fetchEmails();
        } catch (error) {
            console.error('Failed to send email:', error);
            alert('Failed to send email. Please check your EmailJS configuration in .env file.');
        } finally {
            setSendingEmail(null);
        }
    };

    useEffect(() => {
        fetchEmails();
    }, []);

    const fetchEmails = async () => {
        try {
            setLoading(true);
            const res = await leadsAPI.getAll();
            // Filter leads that have generated emails and map them
            const emailsWithData = res.data
                .filter(lead => lead.ai_email)
                .map(lead => {
                    // Simple parse for subject from "Subject: ... \n\n Body" format
                    const subjectMatch = lead.ai_email.match(/^Subject:\s*(.+)/i);
                    const subject = subjectMatch ? subjectMatch[1] : 'No Subject';

                    return {
                        id: lead.id,
                        subject: subject,
                        recipient: lead.email,
                        status: 'draft', // Currently all stored emails are drafts
                        date: new Date(lead.updated_at).toLocaleDateString(),
                        type: lead.classification === 'Hot' ? 'Proposal' : 'Outreach',
                        classification: lead.classification
                    };
                });
            setEmails(emailsWithData);
        } catch (error) {
            console.error('Failed to fetch emails:', error);
        } finally {
            setLoading(false);
        }
    };

    const getFilteredEmails = () => {
        return emails.filter(email => {
            const matchesSearch = email.subject.toLowerCase().includes(search.toLowerCase()) ||
                email.recipient.toLowerCase().includes(search.toLowerCase());
            const matchesFilter = filter === 'all' || email.status === filter;
            return matchesSearch && matchesFilter;
        });
    };

    const emailStats = [
        { label: 'Drafts Available', value: emails.length, change: '0%', color: 'card-yellow' },
        { label: 'Emails Sent', value: '0', change: 'N/A', color: 'card-green' }, // Placeholder as we don't track sent yet
        { label: 'Open Rate', value: '0%', change: 'N/A', color: 'card-pink' },
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case 'sent': return 'badge-cold';
            case 'draft': return 'badge-warm';
            case 'scheduled': return 'badge-hot';
            default: return 'badge-pending';
        }
    };

    return (
        <div>
            {/* Header */}
            <div className="section-header" style={{ marginBottom: 24 }}>
                <div>
                    <h2 className="dashboard-title-cursive" style={{ fontSize: '2.5rem' }}>Emails</h2>
                    <p className="text-gray" style={{ marginTop: 4 }}>Manage your outreach campaigns and templates</p>
                </div>
                <button className="btn btn-primary" onClick={() => alert('To create a new email, go to Leads and generate one for a specific lead.')}>
                    <Plus size={16} />
                    Compose Email
                </button>
            </div>

            {/* Stats Row */}
            <div className="stats-row" style={{ marginBottom: 24 }}>
                {emailStats.map((stat, index) => (
                    <div key={index} className={`stat-card-vibrant ${stat.color}`} style={{ height: 'auto', minHeight: 120 }}>
                        <div>
                            <div className="stat-vibrant-header">{stat.label}</div>
                            <div className="stat-vibrant-value">{stat.value}</div>
                            <div style={{ fontSize: '0.75rem', marginTop: 4, opacity: 0.9 }}>
                                <span style={{ fontWeight: 600 }}>{stat.change}</span> from last month
                            </div>
                        </div>
                        <div className="illustration-blob"></div>
                    </div>
                ))}
            </div>

            {/* Filters Bar */}
            <div className="card filters-bar">
                <div style={{ position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-gray)' }} />
                    <input
                        type="text"
                        placeholder="Search emails..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input"
                        style={{ paddingLeft: 40 }}
                    />
                </div>

                <div className="filter-buttons">
                    <Filter size={16} style={{ color: 'var(--text-gray)' }} />
                    {['all', 'Sent', 'Draft', 'Scheduled'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f.toLowerCase())}
                            className={`filter-btn ${filter === f.toLowerCase() ? 'active' : ''}`}
                        >
                            {f === 'all' ? 'All' : f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Emails List */}
            <div className="card">
                <table>
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Recipient</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Last Updated</th>
                            <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={6} style={{ textAlign: 'center', padding: '40px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                                        <Loader className="animate-spin" size={20} /> Loading emails...
                                    </div>
                                </td>
                            </tr>
                        ) : getFilteredEmails().length === 0 ? (
                            <tr>
                                <td colSpan={6} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-gray)' }}>
                                    No emails found. Generated emails from leads will appear here.
                                </td>
                            </tr>
                        ) : (
                            getFilteredEmails().map((email) => (
                                <tr key={email.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                            <div style={{
                                                width: 32, height: 32, borderRadius: 8,
                                                background: 'rgba(255,255,255,0.05)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                color: 'var(--accent-primary)'
                                            }}>
                                                <Mail size={16} />
                                            </div>
                                            <span style={{ fontWeight: 500 }}>{email.subject}</span>
                                        </div>
                                    </td>
                                    <td className="text-gray">{email.recipient}</td>
                                    <td>
                                        <span style={{
                                            padding: '4px 10px', borderRadius: '12px',
                                            background: 'rgba(255,255,255,0.05)', fontSize: '0.7rem',
                                            border: '1px solid rgba(255,255,255,0.1)'
                                        }}>
                                            {email.type}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`badge ${getStatusBadge(email.status)}`} style={{ textTransform: 'capitalize' }}>
                                            {email.status}
                                        </span>
                                    </td>
                                    <td className="text-gray">{email.date}</td>
                                    <td>
                                        <div className="actions">
                                            <button
                                                className="btn-icon"
                                                title="Send Email"
                                                onClick={() => handleSendEmail(email.id, email)}
                                                disabled={sendingEmail === email.id}
                                                style={{ color: 'var(--accent-primary)' }}
                                            >
                                                {sendingEmail === email.id ? (
                                                    <Loader className="animate-spin" size={16} />
                                                ) : (
                                                    <Send size={16} />
                                                )}
                                            </button>
                                            <button className="btn-icon" title="Edit">
                                                <Edit3 size={16} />
                                            </button>
                                            <button className="btn-icon" title="Delete" style={{ color: '#ef4444' }}>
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
        </div>
    );
}
