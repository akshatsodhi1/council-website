import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#8b2d38', color: 'white', padding: '4rem 2rem 1rem 2rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>

                {/* Column 1: Student Council */}
                <div style={{ flex: '1 1 300px' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 'bold' }}>Student Council</h3>
                    <p style={{ lineHeight: '1.6', fontSize: '0.95rem', opacity: '0.9' }}>
                        Empowering student voices and building a better campus community together.
                    </p>
                </div>

                {/* Column 2: Quick Links */}
                <div style={{ flex: '1 1 200px' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 'bold' }}>Quick Links</h3>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <li><Link to="/#about" style={{ color: 'white', opacity: '0.9', fontSize: '0.95rem' }}>About Us</Link></li>
                        <li><Link to="/crescendo" style={{ color: 'white', opacity: '0.9', fontSize: '0.95rem' }}>Crescendo ↗</Link></li>
                        <li><Link to="/portal" style={{ color: 'white', opacity: '0.9', fontSize: '0.95rem' }}>Grievance Portal</Link></li>
                    </ul>
                </div>

                {/* Column 3: Contact */}
                <div style={{ flex: '1 1 300px' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 'bold' }}>Contact</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: '0.9' }}>
                        <Mail size={18} />
                        <a href="mailto:council@college.edu" style={{ color: 'white', fontSize: '0.95rem' }}>council@college.edu</a>
                    </div>
                </div>
            </div>

            <div style={{
                borderTop: '1px solid rgba(255,255,255,0.1)',
                marginTop: '3rem',
                paddingTop: '1.5rem',
                textAlign: 'center',
                fontSize: '0.85rem',
                opacity: '0.7',
                display: 'flex',
                justifyContent: 'center',
                gap: '1rem'
            }}>
                <span>© 2026 Student Council. All rights reserved.</span>
                <span>|</span>
                <Link to="/admin" style={{ color: 'white', textDecoration: 'none' }}>Admin Login</Link>
            </div>
        </footer>
    );
};

export default Footer;
