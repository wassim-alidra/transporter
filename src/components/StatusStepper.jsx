import React, { useState } from 'react';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

const STEPS = [
    { key: 'pending', label: 'Pending', desc: 'Awaiting acceptance' },
    { key: 'accepted', label: 'Accepted', desc: 'Mission confirmed' },
    { key: 'on_way', label: 'On the way to Pickup', desc: 'En route to farmer' },
    { key: 'picked_up', label: 'Picked Up', desc: 'Cargo loaded' },
    { key: 'transit', label: 'In Transit', desc: 'Heading to buyer' },
    { key: 'delivered', label: 'Delivered', desc: 'Mission complete' },
];

const STEP_IDX = STEPS.reduce((acc, s, i) => { acc[s.key] = i; return acc; }, {});

const StatusStepper = ({ missionId = 'MIS-0038', initialStep = 'accepted', compact = false }) => {
    const [currentIdx, setCurrentIdx] = useState(STEP_IDX[initialStep] ?? 0);
    const [notes, setNotes] = useState('');
    const [timestamps, setTimestamps] = useState({
        pending: '2026-03-03 08:00',
        accepted: '2026-03-03 09:14',
    });
    const [cancelled, setCancelled] = useState(false);

    const advance = () => {
        if (currentIdx < STEPS.length - 1) {
            const nextStep = STEPS[currentIdx + 1];
            const now = new Date().toLocaleString('fr-DZ', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
            setTimestamps(ts => ({ ...ts, [nextStep.key]: now }));
            setCurrentIdx(i => i + 1);
        }
    };

    const isCompleted = (idx) => idx <= currentIdx;
    const isCurrent = (idx) => idx === currentIdx;

    if (cancelled) {
        return (
            <div
                className="glass-card p-8 text-center"
                style={{ borderRadius: 'var(--radius-xl)' }}
            >
                <AlertCircle size={40} className="mx-auto mb-3" style={{ color: '#EF4444' }} />
                <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 18, color: '#1A2421', marginBottom: 6 }}>Mission Cancelled</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>This mission has been reported as cancelled/issue.</p>
            </div>
        );
    }

    return (
        <div className="glass-card" style={{ borderRadius: 'var(--radius-xl)', padding: compact ? 20 : 28 }}>
            {!compact && (
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 17, color: 'var(--text-main)' }}>
                            Delivery Timeline
                        </h3>
                        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>Mission: <strong style={{ color: 'var(--primary)' }}>{missionId}</strong></p>
                    </div>
                    {currentIdx < STEPS.length - 1 && (
                        <button
                            onClick={() => setCancelled(true)}
                            style={{
                                fontSize: 11, fontWeight: 600, color: '#EF4444',
                                background: '#FFF0F0', border: '1px solid #FECACA',
                                borderRadius: 8, padding: '5px 12px', cursor: 'pointer',
                            }}
                        >
                            Report Issue / Cancel
                        </button>
                    )}
                </div>
            )}

            {/* Vertical steps */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {STEPS.map((step, idx) => {
                    const done = isCompleted(idx);
                    const current = isCurrent(idx);
                    const future = idx > currentIdx;

                    return (
                        <div key={step.key} style={{ display: 'flex', gap: 14, position: 'relative' }}>
                            {/* Line + dot */}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                                <div
                                    style={{
                                        width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        border: done ? 'none' : current ? '2px solid var(--primary)' : '2px dashed #CBD5E1',
                                        background: done ? (idx === STEPS.length - 1 ? 'var(--primary)' : 'var(--primary-light)') : current ? 'var(--secondary)' : '#F8FAFC',
                                        color: done ? 'white' : current ? 'var(--primary)' : '#94A3B8',
                                        transition: 'all 0.3s ease',
                                        boxShadow: current ? '0 0 0 4px rgba(47,111,78,0.12)' : 'none',
                                        zIndex: 1,
                                        flexShrink: 0,
                                    }}
                                >
                                    {done ? <CheckCircle size={15} /> : <Clock size={13} />}
                                </div>
                                {idx < STEPS.length - 1 && (
                                    <div
                                        style={{
                                            width: 2, flex: 1, minHeight: 28,
                                            background: idx < currentIdx ? 'var(--primary-light)' : '#E2E8F0',
                                            transition: 'background 0.4s ease',
                                        }}
                                    />
                                )}
                            </div>

                            {/* Content */}
                            <div style={{ paddingBottom: idx < STEPS.length - 1 ? 20 : 0, paddingTop: 4, flex: 1 }}>
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <p style={{
                                            fontSize: 13.5, fontWeight: current ? 700 : done ? 600 : 500,
                                            color: done || current ? 'var(--text-main)' : '#94A3B8',
                                        }}>
                                            {step.label}
                                        </p>
                                        <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 1 }}>
                                            {timestamps[step.key] ? `✓ ${timestamps[step.key]}` : future ? 'Pending...' : step.desc}
                                        </p>
                                    </div>
                                    {current && currentIdx < STEPS.length - 1 && !compact && (
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                                            <input
                                                type="text"
                                                className="input-field"
                                                placeholder="Add notes (optional)"
                                                value={notes}
                                                onChange={e => setNotes(e.target.value)}
                                                style={{ width: 200, fontSize: 12, padding: '7px 12px' }}
                                            />
                                            <button className="btn-primary" onClick={advance} style={{ padding: '7px 16px', fontSize: 12 }}>
                                                <CheckCircle size={13} />
                                                Mark as: {STEPS[currentIdx + 1]?.label}
                                            </button>
                                        </div>
                                    )}
                                    {current && compact && currentIdx < STEPS.length - 1 && (
                                        <button className="btn-primary" onClick={advance} style={{ padding: '5px 12px', fontSize: 11 }}>
                                            Next →
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default StatusStepper;
