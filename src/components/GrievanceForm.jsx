import { useState } from 'react';

const GrievanceForm = ({ onSubmit }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Other');
    const [email, setEmail] = useState('');
    const [files, setFiles] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ title, description, category, email, files, isAnonymous: !email });
        setTitle('');
        setDescription('');
        setCategory('Other');
        setEmail('');
        setFiles(null);
    };

    return (
        <div className="glass-card" style={{ maxWidth: '800px', margin: '4rem auto', padding: '3rem', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.08)' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                {/* Title */}
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.95rem', color: '#333' }}>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        placeholder="Brief summary of your grievance"
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: '8px',
                            border: '1px solid #ddd',
                            fontSize: '1rem',
                            outline: 'none',
                            boxSizing: 'border-box'
                        }}
                    />
                </div>

                {/* Category */}
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.95rem', color: '#333' }}>Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: '8px',
                            border: '1px solid #ddd',
                            fontSize: '1rem',
                            backgroundColor: 'white',
                            boxSizing: 'border-box'
                        }}
                    >
                        <option value="Academic">Academic</option>
                        <option value="Infrastructure">Infrastructure</option>
                        <option value="Canteen">Canteen</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                {/* Description */}
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.95rem', color: '#333' }}>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        rows="5"
                        placeholder="Describe your grievance in detail"
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: '8px',
                            border: '1px solid #ddd',
                            fontSize: '1rem',
                            resize: 'vertical',
                            fontFamily: 'inherit',
                            boxSizing: 'border-box'
                        }}
                    />
                </div>

                {/* Email */}
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.95rem', color: '#333' }}>Email (Required for Tracking ID)</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="your.email@example.com"
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: '8px',
                            border: '1px solid #ddd',
                            fontSize: '1rem',
                            boxSizing: 'border-box'
                        }}
                    />
                    <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.5rem' }}>We will send your unique Tracking ID to this email.</p>
                </div>

                {/* File Upload */}
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.95rem', color: '#333' }}>Upload Photos/Videos (Optional)</label>
                    <div style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '0.8rem',
                        background: 'white'
                    }}>
                        <input
                            type="file"
                            multiple
                            onChange={(e) => setFiles(e.target.files)}
                            style={{ width: '100%' }}
                        />
                    </div>
                    <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.5rem' }}>Upload up to 4 photos or videos as evidence (Max 20MB each)</p>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    style={{
                        marginTop: '1rem',
                        backgroundColor: '#8b2d38',
                        color: 'white',
                        padding: '1rem',
                        fontSize: '1.1rem',
                        borderRadius: '8px',
                        fontWeight: '600',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#6e242d'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#8b2d38'}
                >
                    Submit Grievance
                </button>
            </form>
        </div>
    );
};

export default GrievanceForm;
