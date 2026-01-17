import { useAuth } from '../../context/AuthContext';
import { Bell, Search } from 'lucide-react';

export default function PortalHeader({ title, subtitle }) {
    const { user } = useAuth();

    return (
        <header className="page-header" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '24px 40px',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(12px)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            borderBottom: '1px solid var(--border-color)',
            marginBottom: '32px'
        }}>
            <div className="page-title">
                <h1 style={{ marginBottom: '4px', fontSize: '1.75rem' }}>{title}</h1>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-body)' }}>{subtitle}</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <Search size={18} style={{ position: 'absolute', left: '16px', color: '#94A3B8' }} />
                    <input
                        type="text"
                        placeholder="Search leads..."
                        className="capsule"
                        style={{
                            padding: '12px 20px 12px 48px',
                            border: '1px solid #E2E8F0',
                            background: '#F8FAFC',
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            width: '280px',
                            color: 'var(--text-body)'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '16px' }}>
                    <button style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '50%',
                        border: '1px solid #E2E8F0',
                        background: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-body)',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                    }}>
                        <Bell size={20} />
                    </button>

                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '6px 16px 6px 6px',
                        background: 'white',
                        borderRadius: '30px',
                        border: '1px solid #E2E8F0',
                        cursor: 'pointer'
                    }}>
                        <div style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '50%',
                            background: 'var(--primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            boxShadow: '0 4px 10px rgba(43, 89, 255, 0.3)'
                        }}>
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-heading)', paddingRight: '4px' }}>
                            {user?.name?.split(' ')[0]}
                        </span>
                    </div>
                </div>
            </div>
        </header>
    );
}
