import React, { useState } from 'react';
import { CheckCircle, XCircle, Eye, MapPin, ArrowRight, Package } from 'lucide-react';
import MissionDrawer from './MissionDrawer';

export const mockRequests = [
    {
        id: 'MIS-0041', farmer: 'Ali Benali', buyer: 'Amir Saidi',
        product: 'Tomatoes (800 kg)', pickup: 'Batna, Ain Touta',
        dropoff: 'Alger, Baraki', distance: '320 km',
        fee: '12,800 DZD', date: '2026-03-05', status: 'Pending',
    },
    {
        id: 'MIS-0040', farmer: 'Fatima Zara', buyer: 'Sofiane M.',
        product: 'Potatoes (1.2 T)', pickup: 'Mascara',
        dropoff: 'Oran, Bir El Djir', distance: '85 km',
        fee: '6,400 DZD', date: '2026-03-04', status: 'Pending',
    },
    {
        id: 'MIS-0039', farmer: 'Karim Cherif', buyer: 'Yasmine O.',
        product: 'Wheat (2 T)', pickup: 'Tiaret',
        dropoff: 'Relizane', distance: '140 km',
        fee: '9,200 DZD', date: '2026-03-04', status: 'Pending',
    },
    {
        id: 'MIS-0038', farmer: 'Nadia Krim', buyer: 'Riad S.',
        product: 'Olives (600 kg)', pickup: 'Bejaia',
        dropoff: 'Tizi Ouzou', distance: '60 km',
        fee: '4,800 DZD', date: '2026-03-03', status: 'Accepted',
    },
    {
        id: 'MIS-0037', farmer: 'Omar Hadj', buyer: 'Leila B.',
        product: 'Dates (400 kg)', pickup: 'Biskra',
        dropoff: 'Constantine', distance: '230 km',
        fee: '10,400 DZD', date: '2026-03-02', status: 'Rejected',
    },
    {
        id: 'MIS-0036', farmer: 'Samira Daoud', buyer: 'Hani K.',
        product: 'Citrus (500 kg)', pickup: 'Blida',
        dropoff: 'Boumerdes', distance: '55 km',
        fee: '3,600 DZD', date: '2026-03-01', status: 'Pending',
    },
];

const statusChip = (status) => {
    const map = {
        Pending: 'chip chip-orange',
        Accepted: 'chip chip-sage',
        Rejected: 'chip chip-red',
    };
    return <span className={map[status] || 'chip chip-gray'}>{status}</span>;
};

const RequestsTable = ({ limit, onSelect }) => {
    const [requests, setRequests] = useState(mockRequests);
    const [filter, setFilter] = useState('All');
    const [drawer, setDrawer] = useState(null);

    const filters = ['All', 'Pending', 'Accepted', 'Rejected'];

    const filtered = filter === 'All' ? requests : requests.filter(r => r.status === filter);
    const displayed = limit ? filtered.slice(0, limit) : filtered;

    const handleAccept = (id) => setRequests(rs => rs.map(r => r.id === id ? { ...r, status: 'Accepted' } : r));
    const handleReject = (id) => setRequests(rs => rs.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));
    const handleDetails = (req) => { if (onSelect) onSelect(req); else setDrawer(req); };

    return (
        <>
            {!limit && (
                <div className="flex gap-2 mb-5 flex-wrap">
                    {filters.map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                padding: '6px 16px',
                                borderRadius: 99,
                                border: '1.5px solid',
                                fontSize: 12,
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                borderColor: filter === f ? 'var(--primary)' : '#E2E8F0',
                                background: filter === f ? 'var(--secondary)' : 'white',
                                color: filter === f ? 'var(--primary)' : 'var(--text-muted)',
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            )}

            <div className="glass-card overflow-hidden" style={{ borderRadius: 'var(--radius-xl)', padding: 0 }}>
                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Mission ID</th>
                                <th>Product</th>
                                <th>Pickup</th>
                                <th>Drop-off</th>
                                <th>Farmer</th>
                                <th>Buyer</th>
                                <th>Distance</th>
                                <th>Fee</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayed.map(req => (
                                <tr key={req.id} style={{ cursor: 'pointer' }}>
                                    <td>
                                        <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 12 }}>{req.id}</span>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-1.5">
                                            <Package size={14} className="text-slate-400" />
                                            <span>{req.product}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-1">
                                            <MapPin size={12} style={{ color: 'var(--primary)' }} />
                                            <span>{req.pickup}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-1">
                                            <MapPin size={12} style={{ color: '#EF4444' }} />
                                            <span>{req.dropoff}</span>
                                        </div>
                                    </td>
                                    <td style={{ color: 'var(--text-muted)' }}>{req.farmer}</td>
                                    <td style={{ color: 'var(--text-muted)' }}>{req.buyer}</td>
                                    <td>
                                        <span style={{ fontWeight: 600, color: '#0EA5E9', fontSize: 12 }}>{req.distance}</span>
                                    </td>
                                    <td>
                                        <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 13 }}>{req.fee}</span>
                                    </td>
                                    <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{req.date}</td>
                                    <td>{statusChip(req.status)}</td>
                                    <td>
                                        <div className="flex items-center gap-1.5">
                                            <button
                                                onClick={() => handleDetails(req)}
                                                title="View details"
                                                style={{
                                                    width: 30, height: 30, borderRadius: 8, border: '1px solid #E2E8F0',
                                                    background: 'white', color: 'var(--text-muted)',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                                                    transition: 'all 0.2s',
                                                }}
                                                onMouseEnter={e => { e.currentTarget.style.background = '#F1F5F9'; }}
                                                onMouseLeave={e => { e.currentTarget.style.background = 'white'; }}
                                            >
                                                <Eye size={13} />
                                            </button>
                                            {req.status === 'Pending' && (
                                                <>
                                                    <button
                                                        onClick={() => handleAccept(req.id)}
                                                        title="Accept"
                                                        style={{
                                                            width: 30, height: 30, borderRadius: 8, border: '1px solid #BBF7D0',
                                                            background: '#F0FDF4', color: '#16A34A',
                                                            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                                                            transition: 'all 0.2s',
                                                        }}
                                                    >
                                                        <CheckCircle size={13} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleReject(req.id)}
                                                        title="Reject"
                                                        style={{
                                                            width: 30, height: 30, borderRadius: 8, border: '1px solid #FECACA',
                                                            background: '#FFF7F7', color: '#DC2626',
                                                            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                                                            transition: 'all 0.2s',
                                                        }}
                                                    >
                                                        <XCircle size={13} />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {displayed.length === 0 && (
                        <div className="py-16 text-center" style={{ color: 'var(--text-muted)' }}>
                            <ArrowRight size={32} className="mx-auto mb-3 opacity-30" />
                            <p style={{ fontSize: 14 }}>No requests found</p>
                        </div>
                    )}
                </div>
            </div>

            {drawer && <MissionDrawer mission={drawer} onClose={() => setDrawer(null)} />}
        </>
    );
};

export default RequestsTable;
