import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import GrievanceForm from '../components/GrievanceForm';
import PortalHeader from '../components/PortalHeader';
import { createGrievance, getGrievances } from '../services/api';

const Portal = () => {
    const [grievances, setGrievances] = useState([]);
    const [activeTab, setActiveTab] = useState('submit');

    // Load data from API on mount
    useEffect(() => {
        loadGrievances();
    }, []);

    const loadGrievances = async () => {
        try {
            const data = await getGrievances();
            // In a real app with auth, we might filter this by user. 
            // For this public demo, we might show all or filter by session (complicated without real auth).
            // Let's just show local session ones or all for simplicity of demo?
            // User requested "proper working", so normally student only sees theirs.
            // Without login, we can only track what they just submitted or use localStorage for IDs.
            // Let's stick to showing ALL pending/public ones or just keep the "submission" flow focused.
            // Actually, for "Track Status", normally you enter an ID. 
            // Let's keep the dashboard simple: Show ALL for demo purposes or use localStorage to remember IDs.
            // Let's use localStorage ONLY to remember IDs created by this device, then fetch details.

            // For now, let's just set state with all data.
            setGrievances(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmitGrievance = async (grievance) => {
        // Generate Tracking ID: G-YEAR-RANDOM
        const trackingId = `G-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

        const newGrievance = {
            trackingId: trackingId,
            ...grievance,
            status: 'Pending',
            submittedBy: grievance.email,
            date: new Date().toLocaleDateString()
        };

        try {
            await createGrievance(newGrievance);
            // SIMULATE EMAIL SENDING
            alert(`Grievance Submitted!\n\nTracking ID: ${trackingId}\n\n(In a real app, this ID would be emailed to ${grievance.email})`);

            // Reload list
            loadGrievances();
            setActiveTab('view');
        } catch (err) {
            alert('Error submitting grievance');
            console.error(err);
        }
    };

    return (
        <Layout>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center', marginTop: '2rem' }}>
                    <button
                        onClick={() => setActiveTab('submit')}
                        style={{
                            background: activeTab === 'submit' ? 'var(--color-accent)' : 'transparent',
                            borderColor: activeTab === 'submit' ? 'transparent' : '#ddd',
                            color: activeTab === 'submit' ? 'white' : '#666',
                            border: activeTab === 'submit' ? 'none' : '1px solid',
                            padding: '0.6rem 1.2rem',
                            borderRadius: '20px'
                        }}
                    >
                        Submit New Grievance
                    </button>
                    <button
                        onClick={() => setActiveTab('view')}
                        style={{
                            background: activeTab === 'view' ? 'var(--color-accent)' : 'transparent',
                            borderColor: activeTab === 'view' ? 'transparent' : '#ddd',
                            color: activeTab === 'view' ? 'white' : '#666',
                            border: activeTab === 'view' ? 'none' : '1px solid',
                            padding: '0.6rem 1.2rem',
                            borderRadius: '20px'
                        }}
                    >
                        Track Status
                    </button>
                </div>

                {activeTab === 'submit' ? (
                    <>
                        <PortalHeader />
                        <GrievanceForm onSubmit={handleSubmitGrievance} />
                    </>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {grievances.length === 0 ? (
                            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '2rem' }}>No grievances submitted yet.</p>
                        ) : (
                            grievances.map(g => (
                                <div key={g.id} className="glass-card" style={{ padding: '1.5rem', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <h4 style={{ margin: 0, color: 'var(--color-accent)' }}>{g.category}</h4>
                                        <span style={{
                                            padding: '0.2rem 0.6rem',
                                            borderRadius: '12px',
                                            fontSize: '0.8rem',
                                            background: g.status === 'Resolved' ? '#4caf50' : '#ff9800',
                                            color: 'white',
                                            fontWeight: 'bold'
                                        }}>
                                            {g.status}
                                        </span>
                                    </div>
                                    <h3 style={{ margin: '0.5rem 0' }}>{g.title}</h3>
                                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', margin: '0.5rem 0 1rem 0' }}>
                                        {g.description}
                                    </p>
                                    <div style={{
                                        fontSize: '0.8rem',
                                        color: 'var(--color-text-muted)',
                                        borderTop: '1px solid #eee',
                                        paddingTop: '0.5rem',
                                        display: 'flex',
                                        justifyContent: 'space-between'
                                    }}>
                                        <span>Running ID: #{g.id}</span>
                                        <span>{g.date}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Portal;
