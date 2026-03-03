import React from 'react';
import { DollarSign, TrendingUp, Clock, Download } from 'lucide-react';

const earningsKPI = [
    { label: 'Total Earnings', value: '487,200 DZD', sub: 'Since joining', color: '#2F6F4E', bg: 'rgba(233,242,237,0.9)', icon: DollarSign },
    { label: 'This Month', value: '124,500 DZD', sub: 'March 2026', color: '#0EA5E9', bg: 'rgba(219,234,254,0.9)', icon: TrendingUp },
    { label: 'Pending', value: '13,600 DZD', sub: '2 missions', color: '#F59E0B', bg: 'rgba(254,243,199,0.9)', icon: Clock },
];

const payoutHistory = [
    { date: '2026-02-28', amount: '36,800 DZD', missions: 4, status: 'Paid' },
    { date: '2026-02-14', amount: '48,200 DZD', missions: 5, status: 'Paid' },
    { date: '2026-01-31', amount: '29,400 DZD', missions: 3, status: 'Paid' },
    { date: '2026-01-15', amount: '19,600 DZD', missions: 2, status: 'Pending' },
];

const CHART_BARS = [
    { month: 'Oct', value: 60 }, { month: 'Nov', value: 75 }, { month: 'Dec', value: 55 },
    { month: 'Jan', value: 80 }, { month: 'Feb', value: 90 }, { month: 'Mar', value: 68 },
];

const Earnings = () => (
    <div>
        <div className="section-header mb-6">
            <div>
                <h2 className="section-title">Earnings</h2>
                <p className="section-subtitle">Overview of your revenue, payouts, and financial performance.</p>
            </div>
            <button className="btn-outline" style={{ padding: '8px 16px', fontSize: 12 }}>
                <Download size={13} /> Export Report
            </button>
        </div>

        {/* KPI cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
            {earningsKPI.map(({ label, value, sub, color, bg, icon: Icon }) => (
                <div key={label} className="glass-card kpi-card" style={{ borderRadius: 'var(--radius-xl)', padding: '20px 18px' }}>
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-3" style={{ background: bg, color }}>
                        <Icon size={19} strokeWidth={1.8} />
                    </div>
                    <p style={{ fontSize: 24, fontWeight: 700, fontFamily: 'Poppins', color: 'var(--text-main)', lineHeight: 1 }}>{value}</p>
                    <p style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-main)', marginTop: 6 }}>{label}</p>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{sub}</p>
                </div>
            ))}
        </div>

        {/* Chart placeholder */}
        <div className="glass-card mb-6" style={{ borderRadius: 'var(--radius-xl)', padding: 24 }}>
            <div className="section-header mb-5" style={{ marginBottom: 16 }}>
                <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15 }}>Monthly Earnings</h3>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Last 6 months</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 140, padding: '0 8px' }}>
                {CHART_BARS.map(({ month, value }) => (
                    <div key={month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                        <div
                            style={{
                                width: '100%', borderRadius: '8px 8px 0 0',
                                height: `${value}%`,
                                background: month === 'Mar'
                                    ? 'linear-gradient(180deg, #2F6F4E, #4C9A6A)'
                                    : 'linear-gradient(180deg, #C7D9D0, #E9F2ED)',
                                transition: 'all 0.3s ease',
                            }}
                        />
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{month}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Payout table */}
        <div className="glass-card overflow-hidden" style={{ borderRadius: 'var(--radius-xl)', padding: 0 }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #EEF2F0' }}>
                <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15 }}>Payout History</h3>
            </div>
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Missions</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {payoutHistory.map((p, i) => (
                        <tr key={i}>
                            <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{p.date}</td>
                            <td><span style={{ fontWeight: 700, color: 'var(--primary)' }}>{p.amount}</span></td>
                            <td style={{ color: 'var(--text-muted)' }}>{p.missions} missions</td>
                            <td>
                                <span className={p.status === 'Paid' ? 'chip chip-green' : 'chip chip-orange'}>{p.status}</span>
                            </td>
                            <td>
                                <button style={{
                                    display: 'flex', alignItems: 'center', gap: 4,
                                    padding: '4px 10px', borderRadius: 7, border: '1px solid #E2E8F0',
                                    background: 'white', fontSize: 11.5, cursor: 'pointer', color: 'var(--text-muted)',
                                }}>
                                    <Download size={11} /> Invoice
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

export default Earnings;
