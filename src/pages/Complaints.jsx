import React, { useState } from 'react';
import { MessageSquare, Paperclip, Send, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

const complaintTypes = [
    'Delivery Delay', 'Product Issue', 'Payment Issue', 'System Issue', 'Buyer/Farmer Dispute', 'Other'
];

const missions = ['MIS-0038', 'MIS-0035', 'MIS-0033', 'MIS-0031'];

const mockComplaints = [
    { id: 'CMP-001', type: 'Payment Issue', mission: 'MIS-0033', desc: 'Payment not received 5 days after delivery.', status: 'In Review', date: '2026-02-28' },
    { id: 'CMP-002', type: 'System Issue', mission: 'MIS-0029', desc: 'App crashed during status update.', status: 'Resolved', date: '2026-02-22' },
    { id: 'CMP-003', type: 'Delivery Delay', mission: 'MIS-0027', desc: 'Traffic caused 3h delay, buyer complained.', status: 'Submitted', date: '2026-02-20' },
];

const statusChip = (s) => ({
    Submitted: <span className="chip chip-orange"><Clock size={9} /> Submitted</span>,
    'In Review': <span className="chip chip-blue"><AlertTriangle size={9} /> In Review</span>,
    Resolved: <span className="chip chip-green"><CheckCircle size={9} /> Resolved</span>,
}[s] || <span className="chip chip-gray">{s}</span>);

const Complaints = () => {
    const [type, setType] = useState('');
    const [mission, setMission] = useState('');
    const [desc, setDesc] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setType(''); setMission(''); setDesc('');
    };

    return (
        <div>
            <div className="section-header mb-6">
                <div>
                    <h2 className="section-title">Complaints & Support</h2>
                    <p className="section-subtitle">Report issues with missions, payments, or the platform.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,0.9fr)', gap: 20 }}>
                {/* Form */}
                <div className="glass-card" style={{ borderRadius: 'var(--radius-xl)', padding: 28 }}>
                    <div className="flex items-center gap-2 mb-6">
                        <div style={{ width: 36, height: 36, borderRadius: 12, background: 'var(--secondary)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <MessageSquare size={17} />
                        </div>
                        <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15 }}>Submit a Complaint</h3>
                    </div>

                    {submitted && (
                        <div style={{
                            background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 12,
                            padding: '12px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8,
                        }}>
                            <CheckCircle size={16} style={{ color: '#16A34A' }} />
                            <span style={{ fontSize: 13, fontWeight: 600, color: '#16A34A' }}>Complaint submitted successfully!</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                        <div>
                            <label className="form-label">Complaint Type</label>
                            <div style={{ position: 'relative' }}>
                                <select
                                    className="input-field"
                                    value={type}
                                    onChange={e => setType(e.target.value)}
                                    required
                                >
                                    <option value="">Select type…</option>
                                    {complaintTypes.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="form-label">Linked Mission (optional)</label>
                            <div style={{ position: 'relative' }}>
                                <select className="input-field" value={mission} onChange={e => setMission(e.target.value)}>
                                    <option value="">No linked mission</option>
                                    {missions.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="form-label">Description</label>
                            <textarea
                                className="input-field"
                                rows={5}
                                placeholder="Describe the issue in detail…"
                                value={desc}
                                onChange={e => setDesc(e.target.value)}
                                required
                                style={{ resize: 'vertical', minHeight: 110 }}
                            />
                        </div>

                        <div>
                            <label className="form-label">Upload Evidence (optional)</label>
                            <div className="upload-box">
                                <Paperclip size={20} style={{ color: 'var(--primary)', opacity: 0.6, margin: '0 auto 8px' }} />
                                <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-muted)' }}>
                                    Click or drag files here
                                </p>
                                <p style={{ fontSize: 11, color: '#94A3B8', marginTop: 4 }}>
                                    Images, videos, documents — max 10 MB
                                </p>
                            </div>
                        </div>

                        <button type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: '12px' }}>
                            <Send size={15} /> Submit Complaint
                        </button>
                    </form>
                </div>

                {/* Complaints list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15, marginBottom: 2 }}>My Complaints</h3>
                    {mockComplaints.map(c => (
                        <div key={c.id} className="glass-card" style={{ borderRadius: 'var(--radius-xl)', padding: 18 }}>
                            <div className="flex items-center justify-between mb-2">
                                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.05em' }}>{c.id}</span>
                                {statusChip(c.status)}
                            </div>
                            <p style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-main)', marginBottom: 4 }}>{c.type}</p>
                            {c.mission && (
                                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>
                                    Linked: <strong style={{ color: 'var(--primary)' }}>{c.mission}</strong>
                                </p>
                            )}
                            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.5 }}>{c.desc}</p>
                            <p style={{ fontSize: 11, color: '#94A3B8', marginTop: 8 }}>{c.date}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Complaints;
