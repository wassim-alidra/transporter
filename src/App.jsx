import React, { useState } from 'react';
import Layout from './components/Layout';

// Pages
import Overview from './pages/Overview';
import DeliveryRequests from './pages/DeliveryRequests';
import ActiveMissions from './pages/ActiveMissions';
import UpdateStatus from './pages/UpdateStatus';
import History from './pages/History';
import Earnings from './pages/Earnings';
import Complaints from './pages/Complaints';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

const pages = {
    'overview': Overview,
    'requests': DeliveryRequests,
    'active-missions': ActiveMissions,
    'update-status': UpdateStatus,
    'history': History,
    'earnings': Earnings,
    'complaints': Complaints,
    'profile': Profile,
    'settings': Settings,
};

function App() {
    const [activeTab, setActiveTab] = useState('overview');
    const PageComponent = pages[activeTab] || Overview;

    return (
        <div className="App">
            <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
                <PageComponent setActiveTab={setActiveTab} />
            </Layout>
        </div>
    );
}

export default App;
