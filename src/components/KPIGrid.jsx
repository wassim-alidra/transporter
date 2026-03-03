import React from 'react';
import { Inbox, Truck, CheckCircle, Star, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

const kpis = [
    {
        id: 'requests',
        label: 'New Requests',
        value: '4',
        sub: '+2 today',
        trend: 'up',
        icon: Inbox,
        color: '#2F6F4E',
        bg: 'rgba(233,242,237,0.9)',
    },
    {
        id: 'active',
        label: 'Active Missions',
        value: '2',
        sub: 'In progress',
        trend: 'up',
        icon: Truck,
        color: '#F59E0B',
        bg: 'rgba(254,243,199,0.9)',
    },
    {
        id: 'completed',
        label: 'Completed',
        value: '48',
        sub: 'All time',
        trend: 'up',
        icon: CheckCircle,
        color: '#3D8B5D',
        bg: 'rgba(209,250,229,0.9)',
    },
    {
        id: 'rating',
        label: 'Rating',
        value: '4.8',
        sub: 'Out of 5.0',
        trend: 'up',
        icon: Star,
        color: '#8B5CF6',
        bg: 'rgba(237,233,254,0.9)',
    },
    {
        id: 'earnings',
        label: 'Earnings (DZD)',
        value: '124,500',
        sub: 'This month',
        trend: 'up',
        icon: DollarSign,
        color: '#0EA5E9',
        bg: 'rgba(219,234,254,0.9)',
    },
];

const KPIGrid = () => {
    return (
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: 16,
                marginBottom: 28,
            }}
        >
            {kpis.map(({ id, label, value, sub, trend, icon: Icon, color, bg }) => (
                <div
                    key={id}
                    className="kpi-card glass-card"
                    style={{ padding: '20px 18px', borderRadius: 'var(--radius-xl)' }}
                >
                    <div className="flex items-center justify-between mb-3">
                        <div
                            className="w-10 h-10 rounded-2xl flex items-center justify-center"
                            style={{ background: bg, color }}
                        >
                            <Icon size={19} strokeWidth={1.8} />
                        </div>
                        <span
                            className="flex items-center gap-1"
                            style={{
                                fontSize: 11,
                                fontWeight: 700,
                                color: trend === 'up' ? '#3D8B5D' : '#EF4444',
                            }}
                        >
                            {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                            {trend === 'up' ? '+' : '-'}
                        </span>
                    </div>
                    <p
                        style={{
                            fontSize: 26,
                            fontWeight: 700,
                            fontFamily: 'Poppins',
                            color: 'var(--text-main)',
                            lineHeight: 1,
                            letterSpacing: '-0.02em',
                        }}
                    >
                        {value}
                    </p>
                    <p style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-main)', marginTop: 6 }}>{label}</p>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{sub}</p>
                </div>
            ))}
        </div>
    );
};

export default KPIGrid;
