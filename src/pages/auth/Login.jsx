import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, Eye, EyeOff, LogIn, ChevronLeft, ArrowRight } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = login(email, password);

        if (result.success) {
            // Navigate based on role
            switch (result.user.role) {
                case 'admin':
                    navigate('/admin');
                    break;
                case 'employee':
                    navigate('/employee');
                    break;
                case 'client':
                    navigate('/client');
                    break;
                default:
                    navigate('/');
            }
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
                maxWidth: '420px',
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
                    <img
                        src="https://globaldigitalprojects.com/wp-content/uploads/2024/06/cropped-Global-DP-Logo-300x90.png"
                        alt="Global Digital Projects"
                        style={{ height: '36px', marginBottom: '24px', filter: 'brightness(0)' }}
                    />
                    <h1 style={{ fontSize: '2rem', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
                        Welcome back
                    </h1>
                    <p style={{ color: '#4D4D4D', fontSize: '1rem' }}>
                        Sign in to manage your growth.
                    </p>
                </div>

                {/* Demo Credentials */}
                <div style={{
                    background: 'rgba(57, 106, 252, 0.05)',
                    border: '1px solid rgba(57, 106, 252, 0.1)',
                    borderRadius: '16px',
                    padding: '16px',
                    marginBottom: '24px',
                    fontSize: '0.8rem',
                }}>
                    <p style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: '8px' }}>
                        DEVELOPMENT ACCESS
                    </p>
                    <div style={{ display: 'grid', gap: '4px', color: '#4D4D4D' }}>
                        <p><strong>Admin:</strong> admin@globaldigitalprojects.com / admin123</p>
                        <p><strong>Client:</strong> client@example.com / client123</p>
                    </div>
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
                        <label className="form-label" style={{ color: '#212121', fontWeight: 600 }}>Work Email</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                            <input
                                type="email"
                                className="form-input capsule"
                                placeholder="john@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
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
                                type={showPassword ? 'text' : 'password'}
                                className="form-input capsule"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                style={{ padding: '14px 44px 14px 44px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '16px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'transparent',
                                    border: 'none',
                                    color: '#94A3B8',
                                    cursor: 'pointer',
                                }}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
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
                        {loading ? 'Signing in...' : (
                            <>
                                Sign In <ArrowRight size={18} />
                            </>
                        )}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '32px', color: '#4D4D4D', fontSize: '0.95rem' }}>
                    New to the portal? <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>Create account</Link>
                </p>
            </div>
        </div>
    );
}

