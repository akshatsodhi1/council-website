import Layout from '../components/Layout';

const Crescendo = () => {
    return (
        <Layout>
            <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--color-accent)' }}>Crescendo 2024</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>
                    The wait is almost over. Get ready for the biggest cultural fest of the year.
                </p>
            </div>
        </Layout>
    );
};

export default Crescendo;
