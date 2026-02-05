import './MemberGrid.css';
import { Mail, Phone, Linkedin } from 'lucide-react';

const members = [
    {
        id: 1,
        name: "Nayan Dhar",
        role: "President",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop",
        email: "president@college.edu",
        phone: "+91 98765 43210",
        linkedin: "#"
    },
    {
        id: 2,
        name: "Meet Mandhan",
        role: "Vice President",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop",
        email: "vp@college.edu",
        phone: "+91 98765 43211",
        linkedin: "#"
    },
    {
        id: 3,
        name: "Gauri Verma",
        role: "Organizing Secretary",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2670&auto=format&fit=crop",
        email: "orgsec@college.edu",
        phone: "+91 98765 43212",
        linkedin: "#"
    },
    {
        id: 4,
        name: "Karan",
        role: "Treasurer",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop",
        email: "treasurer@college.edu",
        phone: "+91 98765 43213",
        linkedin: "#"
    },
    {
        id: 5,
        name: "Priya Patel",
        role: "Events Coordinator",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
        email: "events@college.edu",
        phone: "+91 98765 43214",
        linkedin: "#"
    },
    {
        id: 6,
        name: "David Kim",
        role: "Communications Lead",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop",
        email: "comm@college.edu",
        phone: "+91 98765 43215",
        linkedin: "#"
    },
    {
        id: 7,
        name: "Sophia Martinez",
        role: "Outreach Director",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1887&auto=format&fit=crop",
        email: "outreach@college.edu",
        phone: "+91 98765 43216",
        linkedin: "#"
    }
];

const MemberGrid = () => {
    return (
        <div className="member-section" style={{ background: '#fdfdfd' }}>
            <h2 className="section-title" style={{ color: '#8b2d38' }}>Meet Your Council</h2>
            <p className="section-subtitle">Elected representatives dedicated to serving the student community</p>

            <div className="member-grid">
                {members.map((member) => (
                    <div key={member.id} className="member-card">
                        <div className="card-image-container">
                            <img src={member.image} alt={member.name} className="card-image" />
                        </div>

                        <div className="card-content">
                            <h3 className="card-name">{member.name}</h3>
                            <span className="card-role">{member.role}</span>

                            <div className="card-contacts">
                                <div className="contact-row">
                                    <Mail size={14} className="icon" />
                                    <span>Email</span>
                                </div>
                                <div className="contact-row">
                                    <Phone size={14} className="icon" />
                                    <span>Call</span>
                                </div>
                                <div className="contact-row">
                                    <Linkedin size={14} className="icon" />
                                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MemberGrid;
