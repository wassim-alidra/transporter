import React, { useState } from 'react';
import { Eye, Download, Filter, ClipboardList } from 'lucide-react';

const historyData = [
    { id: 'MIS-0033', date: '2026-02-28', route: 'Setif → Constantine', fee: '8,400 DZD', status: 'Delivered' },
    { id: 'MIS-0031', date: '2026-02-25', route: 'Oran → Sidi Bel Abbes', fee: '5,600 DZD', status: 'Delivered' },
    { id: 'MIS-0029', date: '2026-02-22', route: 'Annaba → Skikda', fee: '3,200 DZD', status: 'Cancelled' },
    { id: 'MIS-0027', date: '2026-02-20', route: 'Batna → Biskra', fee: '6,800 DZD', status: 'Delivered' },
    { id: 'MIS-0025', date: '2026-02-18', route: 'Tlemcen → Oran', fee: '7,200 DZD', status: 'Rejected' },
    { id: 'MIS-0022', date: '2026-02-14', route: 'Tiaret → Mascara', fee: '4,400 DZD', status: 'Delivered' },
    { id: 'MIS-0020', date: '2026-02-10', route: 'Chlef → Mostaganem', fee: '3,800 DZD', status: 'Cancelled' },
    { id: 'MIS-0018', date: '2026-02-07', route: 'Bejaia → Alger', fee: '9,000 DZD', status: 'Delivered' },
];

const chipMap = {
    Delivered: 'chip chip-green',
    Cancelled: 'chip chip-red',
    Rejected: 'chip chip-gray',
};

const History = () => {
    const [filter, setFilter] = useState('All');
    const tabs = ['All', 'Delivered', 'Cancelled', 'Rejected'];

    const filtered = filter === 'All' ? historyData : historyData.filter(r => r.status === filter);

    return (
        <div>
            <div className="section-header mb-6">
                <div>
                    <h2 className="section-title">Mission History</h2>
                    <p className="section-subtitle">A record of all completed, cancelled, and rejected missions.</p>
                </div>
                <button className="btn-outline" style={{ padding: '8px 16px', fontSize: 12 }}>
                    <Download size={13} /> Export CSV
                </button>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 mb-5 flex-wrap">
                {tabs.map(t => (
                    <button
                        key={t}
                        onClick={() => setFilter(t)}
                        style={{
                            padding: '6px 18px', borderRadius: 99, border: '1.5px solid',
                            fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
                            borderColor: filter === t ? 'var(--primary)' : '#E2E8F0',
                            background: filter === t ? 'var(--secondary)' : 'white',
                            color: filter === t ? 'var(--primary)' : 'var(--text-muted)',
                        }}
                    >
                        {t} {t !== 'All' && <span style={{ opacity: 0.6 }}>({historyData.filter(r => r.status === t).length})</span>}
                    </button>
                ))}
            </div>

            <div className="glass-card overflow-hidden" style={{ borderRadius: 'var(--radius-xl)', padding: 0 }}>
                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Mission ID</th>
                                <th>Date</th>
                                <th>Route</th>
                                <th>Fee</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(r => (
                                <tr key={r.id}>
                                    <td><span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 12 }}>{r.id}</span></td>
                                    <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{r.date}</td>
                                    <td style={{ fontWeight: 500 }}>{r.route}</td>
                                    <td><span style={{ fontWeight: 700, color: 'var(--primary)' }}>{r.fee}</span></td>
                                    <td><span className={chipMap[r.status] || 'chip chip-gray'}>{r.status}</span></td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button
                                                style={{
                                                    display: 'flex', alignItems: 'center', gap: 5,
                                                    padding: '5px 12px', borderRadius: 8, border: '1px solid #E2E8F0',
                                                    background: 'white', fontSize: 12, fontWeight: 500, cursor: 'pointer',
                                                    color: 'var(--text-muted)', transition: 'all 0.2s',
                                                }}
                                            >
                                                <Eye size={12} /> Details
                                            </button>
                                            {r.status === 'Delivered' && (
                                                <button
                                                    style={{
                                                        display: 'flex', alignItems: 'center', gap: 5,
                                                        padding: '5px 12px', borderRadius: 8, border: '1px solid #BBF7D0',
                                                        background: '#F0FDF4', fontSize: 12, fontWeight: 500, cursor: 'pointer',
                                                        color: '#15803D', transition: 'all 0.2s',
                                                    }}
                                                >
                                                    <Download size={12} /> Receipt
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filtered.length === 0 && (
                        <div className="py-16 text-center" style={{ color: 'var(--text-muted)' }}>
                            <ClipboardList size={32} className="mx-auto mb-3 opacity-30" />
                            <p>No {filter.toLowerCase()} missions found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default History;
