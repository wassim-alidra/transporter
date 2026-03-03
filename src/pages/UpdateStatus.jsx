import React, { useState } from 'react';
import StatusStepper from '../components/StatusStepper';
import { ChevronDown, RefreshCw } from 'lucide-react';

const missions = [
    { id: 'MIS-0038', label: 'MIS-0038 — Bejaia → Tizi Ouzou', stepKey: 'accepted' },
    { id: 'MIS-0035', label: 'MIS-0035 — Blida → Alger', stepKey: 'transit' },
];

const UpdateStatus = () => {
    const [selected, setSelected] = useState(missions[0]);

    return (
        <div>
            <div className="section-header mb-6">
                <div>
                    <h2 className="section-title">Update Delivery Status</h2>
                    <p className="section-subtitle">Progress through delivery milestones and log timestamps in real time.</p>
                </div>
                <div className="flex items-center gap-2">
                    <RefreshCw size={16} style={{ color: 'var(--primary)' }} />
                </div>
            </div>

            {/* Mission selector */}
            <div
                className="glass-card mb-6"
                style={{ borderRadius: 'var(--radius-xl)', padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 16 }}
            >
                <div style={{ flex: 1 }}>
                    <p className="form-label">Select Mission</p>
                    <div style={{ position: 'relative' }}>
                        <select
                            className="input-field"
                            value={selected.id}
                            onChange={e => setSelected(missions.find(m => m.id === e.target.value))}
                        >
                            {missions.map(m => (
                                <option key={m.id} value={m.id}>{m.label}</option>
                            ))}
                        </select>
                        <ChevronDown size={15} style={{
                            position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                            color: 'var(--text-muted)', pointerEvents: 'none',
                        }} />
                    </div>
                </div>
                <div style={{ flexShrink: 0, textAlign: 'right' }}>
                    <p className="form-label">Current Step</p>
                    <span className="chip chip-sage" style={{ fontSize: 12 }}>
                        {selected.stepKey.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
                    </span>
                </div>
            </div>

            <StatusStepper missionId={selected.id} initialStep={selected.stepKey} key={selected.id} />
        </div>
    );
};

export default UpdateStatus;
