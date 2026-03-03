import React from 'react';
import KPIGrid from '../components/KPIGrid';
import RequestsTable from '../components/RequestsTable';
import StatusStepper from '../components/StatusStepper';
import { Truck, ArrowRight, Zap } from 'lucide-react';

const activeMission = {
    id: 'MIS-0038',
    product: 'Olives (600 kg)',
    pickup: 'Bejaia',
    dropoff: 'Tizi Ouzou',
    stepIdx: 1,
};

const Overview = ({ setActiveTab }) => {
    return (
        <div>
            {/* Page header */}
            <div className="section-header mb-6">
                <div>
                    <h2 className="section-title">Good morning, Youssef 👋</h2>
                    <p className="section-subtitle">Here's what's happening with your missions today.</p>
                </div>
                <button className="btn-primary" onClick={() => setActiveTab && setActiveTab('requests')}>
                    <Zap size={15} />
                    View New Requests
                </button>
            </div>

            {/* KPI Grid */}
            <KPIGrid />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
                {/* Active Mission Highlight */}
                <div
                    className="glass-card"
                    style={{
                        borderRadius: 'var(--radius-xl)',
                        padding: 24,
                        background: 'linear-gradient(135deg, #2F6F4E 0%, #4C9A6A 100%)',
                        border: 'none',
                        color: 'white',
                    }}
                >
                    <div className="flex items-center gap-2 mb-4">
                        <Truck size={18} style={{ color: 'rgba(255,255,255,0.8)' }} />
                        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>
                            Active Mission
                        </span>
                    </div>
                    <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 20, marginBottom: 4 }}>{activeMission.id}</h3>
                    <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 12 }}>{activeMission.product}</p>
                    <div className="flex items-center gap-2 mb-5">
                        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', background: 'rgba(255,255,255,0.15)', padding: '4px 10px', borderRadius: 99 }}>
                            {activeMission.pickup}
                        </span>
                        <ArrowRight size={14} style={{ color: 'rgba(255,255,255,0.6)' }} />
                        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', background: 'rgba(255,255,255,0.15)', padding: '4px 10px', borderRadius: 99 }}>
                            {activeMission.dropoff}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 mb-5">
                        <span style={{ fontSize: 12, background: 'rgba(255,255,255,0.2)', color: 'white', padding: '4px 12px', borderRadius: 99, fontWeight: 700 }}>
                            ● Accepted — Next: On the way to Pickup
                        </span>
                    </div>
                    <button
                        onClick={() => setActiveTab && setActiveTab('update-status')}
                        style={{
                            background: 'white', color: 'var(--primary)', border: 'none',
                            borderRadius: 10, padding: '10px 18px', fontWeight: 700, fontSize: 13,
                            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
                            transition: 'all 0.2s',
                        }}
                    >
                        Update Status <ArrowRight size={14} />
                    </button>
                </div>

                {/* Status Stepper compact */}
                <StatusStepper missionId="MIS-0038" initialStep="accepted" compact />
            </div>

            {/* Latest Requests */}
            <div>
                <div className="section-header mb-4">
                    <div>
                        <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 16 }}>Latest Requests</h3>
                        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Preview of the 3 most recent delivery requests</p>
                    </div>
                    <button
                        className="btn-outline"
                        onClick={() => setActiveTab && setActiveTab('requests')}
                        style={{ padding: '8px 16px', fontSize: 12 }}
                    >
                        View All
                    </button>
                </div>
                <RequestsTable limit={3} />
            </div>
        </div>
    );
};

export default Overview;
