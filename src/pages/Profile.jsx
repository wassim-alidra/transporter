import React, { useState } from 'react';
import { User, Truck, Upload, Save, CheckCircle, Snowflake } from 'lucide-react';

const FormSection = ({ title, icon: Icon, children }) => (
    <div className="glass-card" style={{ borderRadius: 'var(--radius-xl)', padding: 26, marginBottom: 20 }}>
        <div className="flex items-center gap-3 mb-6">
            <div style={{ width: 38, height: 38, borderRadius: 12, background: 'var(--secondary)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={18} />
            </div>
            <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15 }}>{title}</h3>
        </div>
        {children}
    </div>
);

const Field = ({ label, type = 'text', placeholder, defaultValue, ...rest }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label className="form-label">{label}</label>
        <input type={type} className="input-field" placeholder={placeholder} defaultValue={defaultValue} {...rest} />
    </div>
);

const Profile = () => {
    const [coldStorage, setColdStorage] = useState(false);
    const [saved, setSaved] = useState(false);
    const [photoHover, setPhotoHover] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div>
            <div className="section-header mb-6">
                <div>
                    <h2 className="section-title">Profile & Vehicle Info</h2>
                    <p className="section-subtitle">Keep your personal and vehicle information up to date.</p>
                </div>
            </div>

            {saved && (
                <div style={{
                    background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 12,
                    padding: '12px 18px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8,
                }}>
                    <CheckCircle size={16} style={{ color: '#16A34A' }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#16A34A' }}>Profile saved successfully!</span>
                </div>
            )}

            {/* Avatar */}
            <div className="glass-card mb-6" style={{ borderRadius: 'var(--radius-xl)', padding: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
                <div
                    style={{
                        width: 80, height: 80, borderRadius: '50%', overflow: 'hidden',
                        border: '3px solid white', boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
                        position: 'relative', cursor: 'pointer', flexShrink: 0,
                    }}
                    onMouseEnter={() => setPhotoHover(true)}
                    onMouseLeave={() => setPhotoHover(false)}
                >
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Transporter88" alt="Profile" style={{ width: '100%', height: '100%' }} />
                    {photoHover && (
                        <div style={{
                            position: 'absolute', inset: 0, background: 'rgba(47,111,78,0.75)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <Upload size={18} style={{ color: 'white' }} />
                        </div>
                    )}
                </div>
                <div>
                    <p style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 17, color: 'var(--text-main)' }}>Youssef Mansouri</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Transporter · Joined Feb 2025</p>
                    <span className="chip chip-green mt-2" style={{ marginTop: 6 }}>Verified ✓</span>
                </div>
            </div>

            {/* Transporter info */}
            <FormSection title="Personal Information" icon={User}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <Field label="Full Name" placeholder="Youssef Mansouri" defaultValue="Youssef Mansouri" />
                    <Field label="Phone Number" placeholder="+213 6xx xxx xxx" defaultValue="+213 655 123 456" type="tel" />
                    <div style={{ gridColumn: '1 / -1' }}>
                        <Field label="Region / Wilaya" placeholder="e.g. Alger" defaultValue="Alger" />
                    </div>
                </div>
            </FormSection>

            {/* Vehicle info */}
            <FormSection title="Vehicle Information" icon={Truck}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <Field label="Truck Model" placeholder="e.g. Renault Master" defaultValue="Renault Master 2022" />
                    <Field label="Plate Number" placeholder="e.g. 12345-116-A" defaultValue="38291-116-A" />
                    <Field label="License Number" placeholder="Driver's license #" defaultValue="DZ-2019-4812" />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <label className="form-label">Cold Storage</label>
                        <button
                            type="button"
                            onClick={() => setColdStorage(v => !v)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
                                borderRadius: 'var(--radius-lg)', border: '1.5px solid',
                                borderColor: coldStorage ? 'var(--primary)' : '#E2E8F0',
                                background: coldStorage ? 'var(--secondary)' : '#F8FAF9',
                                color: coldStorage ? 'var(--primary)' : 'var(--text-muted)',
                                cursor: 'pointer', fontWeight: 600, fontSize: 13, transition: 'all 0.2s',
                            }}
                        >
                            <Snowflake size={15} />
                            {coldStorage ? 'Yes — Cold Storage Available' : 'No Cold Storage'}
                        </button>
                    </div>
                </div>

                {/* License upload */}
                <div style={{ marginTop: 16 }}>
                    <label className="form-label">Upload Driver's License</label>
                    <div className="upload-box">
                        <Upload size={20} style={{ color: 'var(--primary)', opacity: 0.55, margin: '0 auto 8px' }} />
                        <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-muted)' }}>
                            Drag & drop license scan or click to browse
                        </p>
                        <p style={{ fontSize: 11, color: '#94A3B8', marginTop: 4 }}>
                            PDF, JPG, PNG · max 5 MB
                        </p>
                    </div>
                </div>
            </FormSection>

            <button className="btn-primary" onClick={handleSave} style={{ padding: '13px 32px', fontSize: 14 }}>
                <Save size={16} /> Save Changes
            </button>
        </div>
    );
};

export default Profile;
