import React, { useState } from 'react';
import { X, MapPin, Package, User, Phone, Calendar, DollarSign, Truck, CheckCircle, XCircle, Map } from 'lucide-react';

const statusChip = (status) => {
    const map = { Pending: 'chip chip-orange', Accepted: 'chip chip-sage', Rejected: 'chip chip-red' };
    return <span className={map[status] || 'chip chip-gray'}>{status}</span>;
};

const InfoRow = ({ icon: Icon, label, value, accent }) => (
    <div className="flex gap-3 items-start py-3" style={{ borderBottom: '1px solid #F1F5F1' }}>
        <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: 'var(--secondary)', color: 'var(--primary)' }}
        >
            <Icon size={14} />
        </div>
        <div>
            <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</p>
            <p style={{ fontSize: 13.5, fontWeight: accent ? 700 : 500, color: accent ? 'var(--primary)' : 'var(--text-main)', marginTop: 2 }}>{value}</p>
        </div>
    </div>
);

const MissionDrawer = ({ mission, onClose }) => {
    const [status, setStatus] = useState(mission?.status || 'Pending');
    if (!mission) return null;

    const handleAccept = () => setStatus('Accepted');
    const handleReject = () => setStatus('Rejected');

    return (
        <>
            {/* Overlay */}
            <div className="drawer-overlay" onClick={onClose} />

            {/* Panel */}
            <div className="drawer-panel">
                {/* Header */}
                <div
                    className="flex items-center justify-between px-6 py-5"
                    style={{
                        borderBottom: '1px solid #EEF2F0',
                        background: 'linear-gradient(135deg, #2F6F4E 0%, #4C9A6A 100%)',
                    }}
                >
                    <div>
                        <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                            Mission Details
                        </p>
                        <h2 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 20, color: 'white', marginTop: 2 }}>
                            {mission.id}
                        </h2>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="chip chip-green" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: 'none' }}>
                            {status}
                        </span>
                        <button
                            onClick={onClose}
                            className="w-9 h-9 flex items-center justify-center rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-all"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-6 py-5">
                    {/* Map Placeholder */}
                    <div
                        className="mb-5 flex flex-col items-center justify-center gap-2"
                        style={{
                            height: 160,
                            borderRadius: 'var(--radius-lg)',
                            background: 'linear-gradient(135deg, #E9F2ED 0%, #D1FAE5 100%)',
                            border: '1.5px dashed #A7D4B8',
                        }}
                    >
                        <Map size={32} style={{ color: 'var(--primary)', opacity: 0.5 }} />
                        <p style={{ fontSize: 12.5, color: 'var(--text-muted)', fontWeight: 500 }}>Map preview — coming soon</p>
                        <div className="flex items-center gap-2">
                            <span className="chip chip-sage">{mission.pickup}</span>
                            <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>→</span>
                            <span className="chip chip-red" style={{ background: '#FEE2E2', color: '#991B1B' }}>{mission.dropoff}</span>
                        </div>
                    </div>

                    {/* Info rows */}
                    <div style={{ marginBottom: 8 }}>
                        <InfoRow icon={Package} label="Product" value={mission.product} />
                        <InfoRow icon={MapPin} label="Pickup" value={mission.pickup} accent />
                        <InfoRow icon={MapPin} label="Drop-off" value={mission.dropoff} />
                        <InfoRow icon={User} label="Farmer" value={mission.farmer} />
                        <InfoRow icon={User} label="Buyer" value={mission.buyer} />
                        <InfoRow icon={Truck} label="Distance" value={mission.distance} />
                        <InfoRow icon={DollarSign} label="Proposed Fee" value={mission.fee} accent />
                        <InfoRow icon={Calendar} label="Date Requested" value={mission.date} />
                    </div>

                    {/* Contact snippets - masked */}
                    <div
                        className="rounded-2xl p-4 mb-4"
                        style={{ background: 'var(--secondary)', border: '1px solid #C7D9D0' }}
                    >
                        <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                            Contact Info
                        </p>
                        <div className="flex items-center gap-2 mb-2">
                            <Phone size={13} style={{ color: 'var(--primary)' }} />
                            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Farmer: </span>
                            <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.08em' }}>+213 5** *** 42</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Phone size={13} style={{ color: '#EF4444' }} />
                            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Buyer: </span>
                            <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.08em' }}>+213 6** *** 17</span>
                        </div>
                        <p style={{ fontSize: 11, color: '#94A3B8', marginTop: 8 }}>
                            * Full contact revealed after mission acceptance
                        </p>
                    </div>
                </div>

                {/* Action Footer */}
                {status === 'Pending' && (
                    <div
                        className="px-6 py-4 flex gap-3"
                        style={{ borderTop: '1px solid #EEF2F0', background: '#FAFCFB' }}
                    >
                        <button
                            onClick={handleAccept}
                            className="btn-primary flex-1 justify-center"
                        >
                            <CheckCircle size={15} />
                            Accept Mission
                        </button>
                        <button
                            onClick={handleReject}
                            className="btn-danger flex-1 justify-center"
                        >
                            <XCircle size={15} />
                            Reject
                        </button>
                    </div>
                )}
                {status === 'Accepted' && (
                    <div className="px-6 py-4" style={{ borderTop: '1px solid #EEF2F0', background: '#F0FDF4' }}>
                        <p style={{ fontSize: 13, color: '#16A34A', fontWeight: 600, textAlign: 'center' }}>
                            ✅ Mission accepted — proceed to pickup
                        </p>
                    </div>
                )}
                {status === 'Rejected' && (
                    <div className="px-6 py-4" style={{ borderTop: '1px solid #EEF2F0', background: '#FFF7F7' }}>
                        <p style={{ fontSize: 13, color: '#DC2626', fontWeight: 600, textAlign: 'center' }}>
                            ❌ Mission rejected
                        </p>
                    </div>
                )}
            </div>
        </>
    );
};

export default MissionDrawer;
