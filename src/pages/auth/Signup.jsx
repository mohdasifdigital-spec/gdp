import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, User, Building, ChevronLeft, UserPlus, ArrowRight } from 'lucide-react';

export default function Signup() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { addUser, login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        const newClient = {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            company: formData.company,
            role: 'client',
            plan: 'bronze', // Default plan
            planExpiry: null,
            visibleFields: ['company_name', 'email', 'phone'] // Default fields
        };

        const result = addUser(newClient);

        if (result.success) {
            // Auto login after signup
            login(formData.email, formData.password);
            navigate('/client');
        } else {
            setError(result.error);
        }

        setLoading(false);
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#F8FAFC',
            padding: '24px',
            fontFamily: 'var(--font-body)'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '480px',
                background: 'white',
                borderRadius: '32px',
                border: '1px solid #E2E8F0',
                padding: '48px',
                boxShadow: '0 20px 25px -5px rgba(33, 33, 33, 0.05)',
                position: 'relative'
            }}>
                <Link to="/" style={{
                    position: 'absolute',
                    top: '-48px',
                    left: '0',
                    color: '#94A3B8',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                }}>
                    <ChevronLeft size={16} style={{ transform: 'translateX(-2px)' }} /> Back to home
                </Link>

                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
                        Start your journey
                    </h1>
                    <p style={{ color: '#4D4D4D', fontSize: '1rem' }}>
                        Join 500+ teams scaling with high-precision leads.
                    </p>
                </div>

                {error && (
                    <div style={{
                        background: '#FEF2F2',
                        border: '1px solid #FEE2E2',
                        borderRadius: '12px',
                        padding: '16px',
                        marginBottom: '24px',
                        color: '#EF4444',
                        fontSize: '0.9rem',
                        fontWeight: 500
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.25rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" style={{ color: '#212121', fontWeight: 600 }}>Full Name</label>
                        <div style={{ position: 'relative' }}>
                            <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                            <input
                                type="text"
                                name="name"
                                className="form-input capsule"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                style={{ padding: '14px 16px 14px 44px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}
                            />
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" style={{ color: '#212121', fontWeight: 600 }}>Company Name</label>
                        <div style={{ position: 'relative' }}>
                            <Building size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                            <input
                                type="text"
                                name="company"
                                className="form-input capsule"
                                placeholder="Acme Inc."
                                value={formData.company}
                                onChange={handleChange}
                                required
                                style={{ padding: '14px 16px 14px 44px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}
                            />
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" style={{ color: '#212121', fontWeight: 600 }}>Work Email</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                            <input
                                type="email"
                                name="email"
                                className="form-input capsule"
                                placeholder="john@company.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                style={{ padding: '14px 16px 14px 44px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}
                            />
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" style={{ color: '#212121', fontWeight: 600 }}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                            <input
                                type="password"
                                name="password"
                                className="form-input capsule"
                                placeholder="Create password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                minLength="6"
                                style={{ padding: '14px 16px 14px 44px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}
                            />
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label" style={{ color: '#212121', fontWeight: 600 }}>Confirm Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                            <input
                                type="password"
                                name="confirmPassword"
                                className="form-input capsule"
                                placeholder="Confirm password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                style={{ padding: '14px 16px 14px 44px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary capsule"
                        disabled={loading}
                        style={{
                            marginTop: '12px',
                            height: '54px',
                            background: '#212121',
                            fontSize: '1.05rem',
                            fontWeight: 600,
                            justifyContent: 'center'
                        }}
                    >
                        {loading ? 'Creating account...' : (
                            <>
                                Create Account <ArrowRight size={18} />
                            </>
                        )}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '32px', color: '#4D4D4D', fontSize: '0.95rem' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
                </p>
            </div>
        </div>
    );
}

