import React, { useState } from 'react';
import { Search, Bell, ChevronDown, Menu, Truck } from 'lucide-react';

const notifications = [
    { id: 1, text: 'New delivery request #MIS-0041', time: '2 min ago', unread: true },
    { id: 2, text: 'Mission #MIS-0038 status updated', time: '15 min ago', unread: true },
    { id: 3, text: 'Payment received for #MIS-0035', time: '1h ago', unread: false },
];

const Topbar = ({ onMenuToggle }) => {
    const [notifOpen, setNotifOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const unreadCount = notifications.filter(n => n.unread).length;

    return (
        <header
            className="fixed top-6 right-8 z-30 flex items-center justify-between px-6 gap-4"
            style={{
                left: 'calc(var(--sidebar-width) + 48px)',
                height: 'var(--topbar-height)',
                background: 'rgba(255,255,255,0.88)',
                backdropFilter: 'blur(18px)',
                WebkitBackdropFilter: 'blur(18px)',
                borderRadius: '22px',
                border: '1px solid rgba(255,255,255,0.6)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.05)',
            }}
        >
            {/* Mobile hamburger */}
            <button
                onClick={onMenuToggle}
                className="lg:hidden text-slate-500 hover:text-slate-800 p-2 rounded-xl transition-colors"
            >
                <Menu size={22} />
            </button>

            {/* Search */}
            <div className="flex-1 max-w-md relative group">
                <Search
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[var(--primary)] transition-colors"
                />
                <input
                    type="text"
                    placeholder="Search missions, orders, locations…"
                    className="input-field pl-10 py-2.5 text-sm"
                />
            </div>

            <div className="flex items-center gap-3">
                {/* Notifications */}
                <div className="relative">
                    <button
                        onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                        className="relative w-10 h-10 flex items-center justify-center rounded-2xl transition-all text-slate-500 hover:bg-slate-100"
                    >
                        <Bell size={20} strokeWidth={1.8} />
                        {unreadCount > 0 && (
                            <span
                                className="absolute top-2 right-2 w-2 h-2 rounded-full ring-2 ring-white"
                                style={{ background: 'var(--primary)' }}
                            />
                        )}
                    </button>

                    {notifOpen && (
                        <div
                            className="absolute right-0 top-full mt-2 w-80 rounded-2xl border border-slate-100 overflow-hidden"
                            style={{ background: 'white', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}
                        >
                            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                                <span style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 13 }}>Notifications</span>
                                <span className="chip chip-sage">{unreadCount} new</span>
                            </div>
                            {notifications.map(n => (
                                <div
                                    key={n.id}
                                    className="px-4 py-3 border-b border-slate-50 flex gap-3 items-start transition-colors hover:bg-slate-50 cursor-pointer"
                                    style={{ background: n.unread ? 'rgba(233,242,237,0.4)' : 'white' }}
                                >
                                    <div
                                        className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center"
                                        style={{ background: 'var(--secondary)', color: 'var(--primary)' }}
                                    >
                                        <Truck size={15} />
                                    </div>
                                    <div>
                                        <p style={{ fontSize: 12.5, color: 'var(--text-main)', fontWeight: n.unread ? 600 : 400 }}>{n.text}</p>
                                        <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{n.time}</p>
                                    </div>
                                </div>
                            ))}
                            <div className="px-4 py-3 text-center">
                                <button style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>View all notifications</button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Profile */}
                <div className="relative">
                    <button
                        onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                        className="flex items-center gap-2.5 pl-4 border-l border-slate-100 cursor-pointer group"
                    >
                        <div className="w-9 h-9 rounded-2xl overflow-hidden border-2 border-white shadow-md ring-2 ring-transparent group-hover:ring-[var(--primary-light)] transition-all">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Transporter88" alt="Profile" />
                        </div>
                        <div className="hidden sm:flex flex-col text-left">
                            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)', lineHeight: 1 }}>Youssef M.</span>
                            <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 3 }}>
                                Transporter
                            </span>
                        </div>
                        <ChevronDown size={14} className="text-slate-400" />
                    </button>

                    {profileOpen && (
                        <div
                            className="absolute right-0 top-full mt-2 w-52 rounded-2xl border border-slate-100 overflow-hidden"
                            style={{ background: 'white', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}
                        >
                            {['My Profile', 'Settings', 'Sign Out'].map((item, i) => (
                                <button
                                    key={i}
                                    className="w-full text-left px-4 py-3 text-sm border-b border-slate-50 transition-colors hover:bg-slate-50"
                                    style={{ color: item === 'Sign Out' ? '#EF4444' : 'var(--text-main)', fontWeight: 500 }}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Topbar;
