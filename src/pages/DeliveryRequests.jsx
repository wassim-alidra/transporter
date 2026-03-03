import React from 'react';
import RequestsTable from '../components/RequestsTable';
import { Inbox } from 'lucide-react';

const DeliveryRequests = () => {
    return (
        <div>
            <div className="section-header mb-6">
                <div>
                    <h2 className="section-title">Delivery Requests</h2>
                    <p className="section-subtitle">Review and respond to incoming delivery requests from farmers.</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="chip chip-orange">
                        <Inbox size={11} />
                        4 Pending
                    </span>
                </div>
            </div>
            <RequestsTable />
        </div>
    );
};

export default DeliveryRequests;
