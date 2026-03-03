import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const Layout = ({ children, activeTab, setActiveTab }) => {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100%', background: 'var(--background)' }}>
            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
            />
            <div
                style={{
                    marginLeft: 'calc(var(--sidebar-width) + 24px)',
                    flex: 1,
                    minWidth: 0,
                }}
                className="lg:ml-[calc(var(--sidebar-width)+24px)] ml-0"
            >
                <Topbar onMenuToggle={() => setMobileOpen(true)} />
                <main style={{ paddingTop: 'calc(var(--topbar-height) + 48px)', paddingLeft: 24, paddingRight: 24, paddingBottom: 48 }}>
                    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
