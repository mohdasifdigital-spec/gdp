import { useLeads } from '../../context/LeadContext';
import { useAuth } from '../../context/AuthContext';
import { Calendar, FileSpreadsheet } from 'lucide-react';

export default function LeadHistory() {
    const { getLeadsByClient } = useLeads();
    const { user } = useAuth();

    const myLeads = getLeadsByClient(user.id);

    // Group leads by date
    const leadsByDate = myLeads.reduce((acc, lead) => {
        const date = new Date(lead.createdAt).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
        if (!acc[date]) acc[date] = [];
        acc[date].push(lead);
        return acc;
    }, {});

    // Sort dates descending
    const sortedDates = Object.keys(leadsByDate).sort((a, b) =>
        new Date(b) - new Date(a)
    );

    return (
        <div className="animate-fadeIn">
            <div className="header">
                <div>
                    <h1 className="header-title">Lead History</h1>
                    <p style={{ color: 'var(--text-muted)' }}>
                        View your leads organized by date received
                    </p>
                </div>
            </div>

            {sortedDates.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-2xl)' }}>
                    <FileSpreadsheet size={48} style={{ color: 'var(--text-muted)', marginBottom: 'var(--spacing-md)' }} />
                    <p style={{ color: 'var(--text-muted)' }}>No leads received yet</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                    {sortedDates.map(date => (
                        <div key={date} className="card">
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-md)',
                                marginBottom: 'var(--spacing-lg)',
                                paddingBottom: 'var(--spacing-md)',
                                borderBottom: '1px solid var(--border)',
                            }}>
                                <Calendar size={20} style={{ color: 'var(--primary)' }} />
                                <h3 style={{ fontSize: 'var(--text-lg)' }}>{date}</h3>
                                <span className="badge badge-primary" style={{ marginLeft: 'auto' }}>
                                    {leadsByDate[date].length} lead(s)
                                </span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                                {leadsByDate[date].map(lead => (
                                    <div
                                        key={lead.id}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            padding: 'var(--spacing-md)',
                                            background: lead.isDuplicate ? 'var(--duplicate-bg)' : 'var(--bg-dark)',
                                            border: `1px solid ${lead.isDuplicate ? 'var(--duplicate-border)' : 'var(--border)'}`,
                                            borderRadius: 'var(--radius-md)',
                                        }}
                                    >
                                        <div>
                                            <p style={{ fontWeight: 500 }}>{lead.data.company_name}</p>
                                            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                                                {lead.data.email}
                                            </p>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                                            <span className="badge badge-primary">{lead.leadType?.toUpperCase()}</span>
                                            {lead.isDuplicate && (
                                                <span className="duplicate-badge">Duplicate</span>
                                            )}
                                            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                                                {new Date(lead.createdAt).toLocaleTimeString()}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
