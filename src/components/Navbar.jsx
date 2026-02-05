import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar glass-card">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    College Council
                </Link>
                <ul className="nav-menu">
                    <li className="nav-item">
                        <Link to="/#about" className="nav-links">
                            About Us
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/crescendo" className="nav-links">
                            Crescendo
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/portal" className="nav-links portal-btn">
                            Grievance Portal
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
