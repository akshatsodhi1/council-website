import { User, MessageSquare, Calendar } from 'lucide-react';

const CouncilInfo = () => {
    return (
        <div className="about-section" style={{ padding: '4rem 1rem', background: 'white' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: '#8b2d38' }}>About the Student Council</h2>
                <p style={{
                    fontSize: '1.1rem',
                    color: '#555',
                    lineHeight: '1.8',
                    marginBottom: '2rem',
                    maxWidth: '800px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    The Student Council serves as a vital bridge between the student body and the faculty, working to enhance the
                    campus experience for everyone. While we don't have direct administrative authority, we represent student
                    voices, organize meaningful events, and ensure your concerns reach the right ears.
                </p>
                <p style={{
                    fontSize: '1rem',
                    color: '#666',
                    lineHeight: '1.8',
                    marginBottom: '4rem',
                    maxWidth: '800px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    Our council is democratically elected by the student body each academic year to advocate for student interests,
                    facilitate communication, and create a vibrant campus culture.
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    textAlign: 'left'
                }}>
                    <div className="feature-card" style={{ padding: '2rem', borderRadius: '12px', border: '1px solid #eee', background: 'white' }}>
                        <div style={{
                            background: '#fdf2f4',
                            width: '50px',
                            height: '50px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1rem'
                        }}>
                            <User size={24} color="#8b2d38" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Student Representation</h3>
                        <p style={{ color: '#666', fontSize: '0.95rem' }}>
                            We amplify student voices in academic committees, ensuring your perspectives are considered in decision-making.
                        </p>
                    </div>

                    <div className="feature-card" style={{ padding: '2rem', borderRadius: '12px', border: '1px solid #eee', background: 'white' }}>
                        <div style={{
                            background: '#fdf2f4',
                            width: '50px',
                            height: '50px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1rem'
                        }}>
                            <MessageSquare size={24} color="#8b2d38" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Open Communication</h3>
                        <p style={{ color: '#666', fontSize: '0.95rem' }}>
                            We facilitate transparent dialogue between students and administration through regular forums and feedback channels.
                        </p>
                    </div>

                    <div className="feature-card" style={{ padding: '2rem', borderRadius: '12px', border: '1px solid #eee', background: 'white' }}>
                        <div style={{
                            background: '#fdf2f4',
                            width: '50px',
                            height: '50px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1rem'
                        }}>
                            <Calendar size={24} color="#8b2d38" />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Campus Events</h3>
                        <p style={{ color: '#666', fontSize: '0.95rem' }}>
                            From our flagship Crescendo festival to workshops, we curate events that enrich your college journey.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CouncilInfo;
