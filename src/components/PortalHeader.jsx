import { Shield, Clock, MessageSquare } from 'lucide-react';

const PortalHeader = () => {
    return (
        <div style={{ textAlign: 'center', padding: '4rem 1rem 2rem 1rem', background: '#fff' }}>
            <h1 style={{
                fontSize: '3rem',
                color: '#8b2d38',
                marginBottom: '1rem',
                fontWeight: 'bold'
            }}>
                Grievance Portal
            </h1>
            <p style={{
                color: '#666',
                fontSize: '1.2rem',
                marginBottom: '4rem'
            }}>
                Your voice matters. Share your concerns anonymously and track their resolution.
            </p>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '4rem',
                flexWrap: 'wrap',
                maxWidth: '1000px',
                margin: '0 auto'
            }}>
                <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: '#fdf2f4',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.5rem'
                    }}>
                        <Shield size={32} color="#8b2d38" />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Anonymous & Safe</h3>
                    <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: '1.5' }}>
                        Submit concerns anonymously with complete privacy protection
                    </p>
                </div>

                <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: '#fdf2f4',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.5rem'
                    }}>
                        <Clock size={32} color="#8b2d38" />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Track Progress</h3>
                    <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: '1.5' }}>
                        Receive a tracking ID to monitor your grievance status
                    </p>
                </div>

                <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: '#fdf2f4',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.5rem'
                    }}>
                        <MessageSquare size={32} color="#8b2d38" />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Get Updates</h3>
                    <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: '1.5' }}>
                        Receive email notifications when status changes
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PortalHeader;
