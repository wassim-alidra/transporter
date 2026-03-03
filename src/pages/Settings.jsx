import React, { useState } from 'react';
import { Bell, Globe, Lock, Trash2, ChevronRight, Shield } from 'lucide-react';

const Toggle = ({ label, desc, defaultOn = false }) => {
    const [on, setOn] = useState(defaultOn);
    return (
        <div
            className="flex items-center justify-between py-4"
            style={{ borderBottom: '1px solid #F1F5F1' }}
        >
            <div>
                <p style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-main)' }}>{label}</p>
                {desc && <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{desc}</p>}
            </div>
            <button
                type="button"
                onClick={() => setOn(v => !v)}
                style={{
                    width: 44, height: 24, borderRadius: 99, border: 'none',
                    background: on ? 'var(--primary)' : '#CBD5E1',
                    cursor: 'pointer', position: 'relative', transition: 'background 0.25s',
                    flexShrink: 0, marginLeft: 16,
                }}
            >
                <span style={{
                    position: 'absolute', top: 3, left: on ? 22 : 3,
                    width: 18, height: 18, borderRadius: '50%', background: 'white',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.2)', transition: 'left 0.25s',
                }} />
            </button>
        </div>
    );
};

const SectionCard = ({ icon: Icon, title, children }) => (
    <div className="glass-card mb-5" style={{ borderRadius: 'var(--radius-xl)', padding: 24 }}>
        <div className="flex items-center gap-3 mb-4">
            <div style={{ width: 36, height: 36, borderRadius: 12, background: 'var(--secondary)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={17} />
            </div>
            <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 14 }}>{title}</h3>
        </div>
        {children}
    </div>
);

const Settings = () => {
    const [language, setLanguage] = useState('fr');

    return (
        <div>
            <div className="section-header mb-6">
                <div>
                    <h2 className="section-title">Settings</h2>
                    <p className="section-subtitle">Manage your notification preferences, language, and account.</p>
                </div>
            </div>

            {/* Notifications */}
            <SectionCard icon={Bell} title="Notification Preferences">
                <Toggle label="New delivery requests" desc="Get alerted when a new mission is available" defaultOn />
                <Toggle label="Status change updates" desc="Notified when mission status changes" defaultOn />
                <Toggle label="Payment confirmations" desc="Receive payment and payout notifications" defaultOn />
                <Toggle label="Complaint updates" desc="Updates on your submitted complaints" />
                <Toggle label="Marketing & announcements" desc="Platform news and feature announcements" />
            </SectionCard>

            {/* Language */}
            <SectionCard icon={Globe} title="Language & Region">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <div>
                        <label className="form-label">Language</label>
                        <select className="input-field" value={language} onChange={e => setLanguage(e.target.value)}>
                            <option value="fr">Français</option>
                            <option value="ar">العربية</option>
                            <option value="en">English</option>
                        </select>
                    </div>
                    <div>
                        <label className="form-label">Timezone</label>
                        <select className="input-field" defaultValue="Africa/Algiers">
                            <option value="Africa/Algiers">Africa/Algiers (UTC+1)</option>
                            <option value="UTC">UTC</option>
                        </select>
                    </div>
                </div>
            </SectionCard>

            {/* Security */}
            <SectionCard icon={Lock} title="Security">
                <button
                    style={{
                        width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '14px 0', background: 'none', border: 'none', cursor: 'pointer',
                        borderBottom: '1px solid #F1F5F1',
                    }}
                >
                    <div>
                        <p style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-main)', textAlign: 'left' }}>Change Password</p>
                        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Update your account password</p>
                    </div>
                    <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />
                </button>
                <button
                    style={{
                        width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '14px 0', background: 'none', border: 'none', cursor: 'pointer',
                    }}
                >
                    <div>
                        <p style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-main)', textAlign: 'left' }}>Two-Factor Authentication</p>
                        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Add an extra layer of security</p>
                    </div>
                    <div style={{ display: 'flex', align: 'center', gap: 8 }}>
                        <span className="chip chip-orange">Not set up</span>
                        <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />
                    </div>
                </button>
            </SectionCard>

            {/* Danger zone */}
            <div style={{ borderRadius: 'var(--radius-xl)', padding: 22, border: '1.5px solid #FECACA', background: '#FFF7F7' }}>
                <div className="flex items-center gap-3 mb-4">
                    <div style={{ width: 36, height: 36, borderRadius: 12, background: '#FEE2E2', color: '#DC2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Shield size={17} />
                    </div>
                    <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 14, color: '#DC2626' }}>Danger Zone</h3>
                </div>
                <button
                    style={{
                        display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px',
                        border: '1.5px solid #FECACA', borderRadius: 'var(--radius-lg)',
                        background: 'white', color: '#DC2626', fontWeight: 600, fontSize: 13, cursor: 'pointer',
                    }}
                >
                    <Trash2 size={14} /> Deactivate Account
                </button>
                <p style={{ fontSize: 11.5, color: '#94A3B8', marginTop: 10 }}>
                    Deactivating your account will remove access. Contact support to reactivate.
                </p>
            </div>
        </div>
    );
};

export default Settings;
