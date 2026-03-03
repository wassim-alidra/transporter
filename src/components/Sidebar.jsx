import React from 'react';
import {
    LayoutDashboard, Inbox, Truck, RefreshCw, ClipboardList,
    DollarSign, MessageSquare, UserCircle, Settings, LogOut, Leaf, X
} from 'lucide-react';

const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'requests', label: 'Delivery Requests', icon: Inbox, badge: 4 },
    { id: 'active-missions', label: 'Active Missions', icon: Truck, badge: 2 },
    { id: 'update-status', label: 'Update Status', icon: RefreshCw },
    { id: 'history', label: 'History', icon: ClipboardList },
    { id: 'earnings', label: 'Earnings', icon: DollarSign },
    { id: 'complaints', label: 'Complaints / Support', icon: MessageSquare },
    { id: 'profile', label: 'Profile & Vehicle', icon: UserCircle },
    { id: 'settings', label: 'Settings', icon: Settings },
];

const Sidebar = ({ activeTab, setActiveTab, mobileOpen, setMobileOpen }) => {
    const handleNav = (id) => {
        setActiveTab(id);
        if (setMobileOpen) setMobileOpen(false);
    };

    return (
        <>
            {/* Mobile overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside
                className={`fixed top-0 left-0 h-full z-50 flex flex-col transition-transform duration-300
          lg:translate-x-0 lg:top-6 lg:left-6 lg:h-[calc(100vh-48px)] lg:rounded-[28px]
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
                style={{
                    width: 'var(--sidebar-width)',
                    background: 'var(--glass-bg)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.5)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.06)',
                }}
            >
                {/* Logo */}
                <div className="flex items-center justify-between px-5 py-6 mb-2">
                    <div className="flex items-center gap-3">
                        <div
                            className="w-11 h-11 flex items-center justify-center text-white shadow-lg rounded-2xl"
                            style={{ background: 'linear-gradient(135deg, #2F6F4E, #4C9A6A)', boxShadow: '0 4px 14px rgba(47,111,78,0.35)' }}
                        >
                            <Leaf size={22} fill="currentColor" />
                        </div>
                        <div>
                            <h1 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '17px', color: '#1A2421', lineHeight: 1 }}>AgriGov</h1>
                            <p style={{ fontSize: '9px', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.18em', textTransform: 'uppercase', marginTop: 4 }}>
                                Transporter Portal
                            </p>
                        </div>
                    </div>
                    {/* Mobile close */}
                    <button
                        onClick={() => setMobileOpen && setMobileOpen(false)}
                        className="lg:hidden text-slate-400 hover:text-slate-600 p-1 rounded-xl transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
                    {navItems.map(({ id, label, icon: Icon, badge }) => (
                        <button
                            key={id}
                            onClick={() => handleNav(id)}
                            className={`nav-item ${activeTab === id ? 'active' : ''}`}
                        >
                            <span className={`nav-icon flex-shrink-0 ${activeTab === id ? 'text-[var(--primary)]' : 'text-slate-400'}`}>
                                <Icon size={18} strokeWidth={1.8} />
                            </span>
                            <span className="flex-1 truncate">{label}</span>
                            {badge && (
                                <span
                                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                                    style={{ background: 'rgba(47,111,78,0.12)', color: 'var(--primary)', border: '1px solid rgba(47,111,78,0.2)' }}
                                >
                                    {badge}
                                </span>
                            )}
                        </button>
                    ))}
                </nav>

                {/* Logout */}
                <div className="px-3 py-5 mt-auto border-t border-slate-100">
                    <button className="nav-item text-slate-400 hover:bg-red-50 hover:text-red-500">
                        <LogOut size={18} strokeWidth={1.8} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
