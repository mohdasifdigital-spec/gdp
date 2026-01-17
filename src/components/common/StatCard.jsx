export default function StatCard({ icon: Icon, title, value, subtitle, color = 'primary' }) {
    const colors = {
        primary: '#396AFC',
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#3B82F6',
    };

    return (
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '24px' }}>
            <div
                style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: `${colors[color]}10`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: colors[color]
                }}
            >
                <Icon size={28} />
            </div>
            <div>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748B', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {title}
                </p>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#212121', lineHeight: '1' }}>
                    {value}
                </h3>
                {subtitle && (
                    <span style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '4px', display: 'block' }}>
                        {subtitle}
                    </span>
                )}
            </div>
        </div>
    );
}

