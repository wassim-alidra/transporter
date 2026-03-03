import React, { useState } from 'react';
import { MapPin, Phone, Clock, ArrowRight, Truck, CheckCircle, XCircle } from 'lucide-react';
import MissionDrawer from '../components/MissionDrawer';
import StatusStepper from '../components/StatusStepper';

const activeMissions = [
    {
        id: 'MIS-0038',
        product: 'Olives (600 kg)',
        pickup: 'Bejaia',
        dropoff: 'Tizi Ouzou',
        farmer: 'Nadia Krim',
        buyer: 'Riad S.',
        farmerPhone: '+213 5** *** 42',
        buyerPhone: '+213 6** *** 17',
        status: 'Accepted',
        stepKey: 'accepted',
        eta: '~2h 15min',
        distance: '60 km',
        fee: '4,800 DZD',
        date: '2026-03-03',
    },
    {
        id: 'MIS-0035',
        product: 'Tomatoes (1 T)',
        pickup: 'Blida',
        dropoff: 'Alger, Bir Mourad Raïs',
        farmer: 'Mourad T.',
        buyer: 'Sara K.',
        farmerPhone: '+213 7** *** 88',
        buyerPhone: '+213 5** *** 31',
        status: 'In Transit',
        stepKey: 'transit',
        eta: '~0h 45min',
        distance: '42 km',
        fee: '3,200 DZD',
        date: '2026-03-03',
    },
];

const statusColor = {
    'Pending': { chip: 'chip chip-orange' },
    'Accepted': { chip: 'chip chip-sage' },
    'On the way to Pickup': { chip: 'chip chip-blue' },
    'Picked Up': { chip: 'chip chip-blue' },
    'In Transit': { chip: 'chip chip-orange' },
    'Delivered': { chip: 'chip chip-green' },
};

const ActiveMissions = () => {
    const [drawer, setDrawer] = useState(null);
    const [stepper, setStepper] = useState(null);

    return (
        <div>
            <div className="section-header mb-6">
                <div>
                    <h2 className="section-title">Active Missions</h2>
                    <p className="section-subtitle">Your currently in-progress deliveries.</p>
                </div>
                <span className="chip chip-sage">
                    <Truck size={11} />
                    {activeMissions.length} Active
                </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20 }}>
                {activeMissions.map(m => (
                    <div
                        key={m.id}
                        className="glass-card"
                        style={{ borderRadius: 'var(--radius-xl)', padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between">
                            <div>
                                <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Mission</p>
                                <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 17, color: 'var(--primary)' }}>{m.id}</h3>
                            </div>
                            <span className={statusColor[m.status]?.chip || 'chip chip-gray'}>{m.status}</span>
                        </div>

                        {/* Route */}
                        <div style={{ background: 'var(--secondary)', borderRadius: 12, padding: '12px 14px' }}>
                            <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>{m.product}</p>
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1">
                                    <MapPin size={13} style={{ color: 'var(--primary)' }} />
                                    <span style={{ fontSize: 13, fontWeight: 600 }}>{m.pickup}</span>
                                </div>
                                <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
                                <div className="flex items-center gap-1">
                                    <MapPin size={13} style={{ color: '#EF4444' }} />
                                    <span style={{ fontSize: 13, fontWeight: 600 }}>{m.dropoff}</span>
                                </div>
                            </div>
                        </div>

                        {/* Contacts masked */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                            <div style={{ background: '#FAFCFB', borderRadius: 10, padding: '10px 12px', border: '1px solid #EEF2F0' }}>
                                <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 3 }}>Farmer</p>
                                <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-main)' }}>{m.farmer.charAt(0)}. ***</p>
                                <div className="flex items-center gap-1 mt-1">
                                    <Phone size={10} style={{ color: 'var(--primary)' }} />
                                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.farmerPhone}</span>
                                </div>
                            </div>
                            <div style={{ background: '#FAFCFB', borderRadius: 10, padding: '10px 12px', border: '1px solid #EEF2F0' }}>
                                <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 3 }}>Buyer</p>
                                <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-main)' }}>{m.buyer.charAt(0)}. ***</p>
                                <div className="flex items-center gap-1 mt-1">
                                    <Phone size={10} style={{ color: '#EF4444' }} />
                                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.buyerPhone}</span>
                                </div>
                            </div>
                        </div>

                        {/* ETA + fee */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                                <Clock size={13} style={{ color: '#F59E0B' }} />
                                <span style={{ fontSize: 12, fontWeight: 600, color: '#92400E' }}>ETA: {m.eta}</span>
                            </div>
                            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)' }}>{m.fee}</span>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                            <button
                                className="btn-primary flex-1 justify-center"
                                style={{ padding: '9px 0', fontSize: 12 }}
                                onClick={() => setStepper(m)}
                            >
                                <CheckCircle size={13} /> Update Status
                            </button>
                            <button
                                className="btn-outline"
                                style={{ padding: '9px 16px', fontSize: 12 }}
                                onClick={() => setDrawer({ ...m, status: m.status })}
                            >
                                Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Stepper modal */}
            {stepper && (
                <div className="drawer-overlay" onClick={() => setStepper(null)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div
                        onClick={e => e.stopPropagation()}
                        style={{ width: 'min(600px, 95vw)', background: 'var(--background)', borderRadius: 'var(--radius-xl)', padding: 24, maxHeight: '90vh', overflowY: 'auto' }}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 16 }}>Update Status — {stepper.id}</h3>
                            <button onClick={() => setStepper(null)} style={{ fontSize: 13, color: 'var(--text-muted)', cursor: 'pointer', background: 'none', border: 'none' }}>✕ Close</button>
                        </div>
                        <StatusStepper missionId={stepper.id} initialStep={stepper.stepKey} />
                    </div>
                </div>
            )}

            {drawer && (
                <MissionDrawer mission={drawer} onClose={() => setDrawer(null)} />
            )}
        </div>
    );
};

export default ActiveMissions;
