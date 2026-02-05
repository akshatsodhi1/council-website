import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getGrievances, updateGrievanceStatus } from '../services/api';

const Admin = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [grievances, setGrievances] = useState([]);

    // Load grievances on mount/auth
    useEffect(() => {
        if (isAuthenticated) {
            loadData();
        }
    }, [isAuthenticated]);

    const loadData = async () => {
        try {
            const data = await getGrievances();
            setGrievances(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        // Simple mock password
        if (password === 'admin123') {
            setIsAuthenticated(true);
        } else {
            alert('Incorrect Password');
        }
    };

    const updateStatus = async (id, newStatus) => {
        try {
            await updateGrievanceStatus(id, newStatus);
            const updated = grievances.map(g =>
                g._id === id ? { ...g, status: newStatus } : g
            );
            setGrievances(updated);
        } catch (err) {
            console.error('Failed to update', err);
        }
    };

    if (!isAuthenticated) {
        return (
            <Layout>
                <div className="glass-card" style={{ maxWidth: '400px', margin: '4rem auto', textAlign: 'center' }}>
                    <h2>Admin Login</h2>
                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                        <input
                            type="password"
                            placeholder="Enter Password (admin123)"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid #ddd' }}
                        />
                        <button type="submit">Login</button>
                    </form>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1>Admin Dashboard</h1>
                    <button onClick={() => setIsAuthenticated(false)} style={{ background: 'transparent', border: '1px solid #8b2d38', color: '#8b2d38' }}>Logout</button>
                </div>

                <div style={{ background: 'white', borderRadius: '12px', padding: '1rem', border: '1px solid #eee' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee' }}>
                                <th style={{ padding: '1rem' }}>Tracking ID</th>
                                <th style={{ padding: '1rem' }}>Date</th>
                                <th style={{ padding: '1rem' }}>Category</th>
                                <th style={{ padding: '1rem' }}>Title</th>
                                <th style={{ padding: '1rem' }}>Status</th>
                                <th style={{ padding: '1rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {grievances.length === 0 ? (
                                <tr>
                                    <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>No grievances found.</td>
                                </tr>
                            ) : (
                                grievances.map(g => (
                                    <tr key={g._id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>{g.trackingId}</td>
                                        <td style={{ padding: '1rem', fontSize: '0.9rem' }}>{g.date}</td>
                                        <td style={{ padding: '1rem' }}>{g.category}</td>
                                        <td style={{ padding: '1rem' }}>{g.title}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '0.2rem 0.6rem',
                                                borderRadius: '12px',
                                                fontSize: '0.8rem',
                                                background: g.status === 'Resolved' ? '#4caf50' : '#ff9800',
                                                color: 'white'
                                            }}>
                                                {g.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <select
                                                value={g.status}
                                                onChange={(e) => updateStatus(g._id, e.target.value)}
                                                style={{ padding: '0.4rem', borderRadius: '4px' }}
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="In Progress">In Progress</option>
                                                <option value="Resolved">Resolved</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
};

export default Admin;
