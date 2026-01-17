import { useLeads } from '../../context/LeadContext';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/common/StatCard';
import PortalHeader from '../../components/common/PortalHeader';
import { FileSpreadsheet, TrendingUp, Clock, Calendar, ArrowUpRight, Zap } from 'lucide-react';

export default function ClientDashboard() {
    const { getLeadsByClient } = useLeads();
    const { user } = useAuth();

    const myLeads = getLeadsByClient(user.id);

    // Calculate stats
    const today = new Date().toDateString();
    const thisWeek = new Date();
    thisWeek.setDate(thisWeek.getDate() - 7);

    const stats = {
        total: myLeads.length,
        today: myLeads.filter(l => new Date(l.createdAt).toDateString() === today).length,
        thisWeek: myLeads.filter(l => new Date(l.createdAt) >= thisWeek).length,
        byType: {
            web: myLeads.filter(l => l.leadType === 'web').length,
            seo: myLeads.filter(l => l.leadType === 'seo').length,
            app: myLeads.filter(l => l.leadType === 'app').length,
            smo: myLeads.filter(l => l.leadType === 'smo').length,
        },
    };

    // Plan expiry
    const planExpiry = user.planExpiry ? new Date(user.planExpiry) : null;
    const daysRemaining = planExpiry ? Math.ceil((planExpiry - new Date()) / (1000 * 60 * 60 * 24)) : 0;

    return (
        <div className="animate-fadeIn">
            <PortalHeader
                title={`Hello, ${user.name.split(' ')[0]} 👋`}
                subtitle={`Overview for ${user.company} • ${user.plan?.toUpperCase()} Plan`}
            />

            <div style={{
                display: 'flex',
                gap: '16px',
                padding: '16px 24px',
                background: daysRemaining < 7 ? 'rgba(239, 68, 68, 0.05)' : 'rgba(57, 106, 252, 0.05)',
                borderRadius: '16px',
                border: `1px solid ${daysRemaining < 7 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(57, 106, 252, 0.1)'}`,
                marginBottom: '32px',
                alignItems: 'center'
            }}>
                <Zap size={20} style={{ color: daysRemaining < 7 ? '#EF4444' : '#396AFC' }} />
                <span style={{ color: daysRemaining < 7 ? '#EF4444' : '#396AFC', fontSize: '0.9rem', fontWeight: 600 }}>
                    Plan status: {daysRemaining < 7 ? `Expiring in ${daysRemaining} days. Please renew to avoid interruption.` : `Active. Your next billing is in ${daysRemaining} days.`}
                </span>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4" style={{ marginBottom: '32px', gap: '24px' }}>
                <StatCard
                    icon={FileSpreadsheet}
                    title="Total Leads"
                    value={stats.total}
                    color="primary"
                />
                <StatCard
                    icon={TrendingUp}
                    title="This Week"
                    value={stats.thisWeek}
                    color="success"
                />
                <StatCard
                    icon={Clock}
                    title="New Today"
                    value={stats.today}
                    color="info"
                />
                <div className="card" style={{
                    background: '#212121',
                    color: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '24px'
                }}>
                    <p style={{ fontSize: '0.8rem', fontWeight: 600, opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                        Active Plan
                    </p>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {user.plan?.toUpperCase()} <ArrowUpRight size={20} style={{ opacity: 0.5 }} />
                    </h3>
                </div>
            </div>

            {/* Growth Insights */}
            <div className="grid grid-cols-2" style={{ marginBottom: '32px', gap: '32px' }}>
                <div className="card">
                    <div style={{ marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#212121', marginBottom: '4px' }}>Monthly Growth</h3>
                        <p style={{ fontSize: '0.9rem', color: '#64748B' }}>Your lead acquisition performance</p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                        <div>
                            <p style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 500, marginBottom: '4px' }}>Verified leads this month</p>
                            <h4 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#212121' }}>{stats.total}</h4>
                        </div>
                        <div style={{ padding: '8px 16px', borderRadius: '100px', background: '#DCFCE7', color: '#10B981', fontSize: '0.85rem', fontWeight: 700 }}>
                            +24.8% <ArrowUpRight size={14} style={{ display: 'inline', marginLeft: '2px' }} />
                        </div>
                    </div>

                    <div style={{ height: '12px', background: '#F1F5F9', borderRadius: '100px', overflow: 'hidden', position: 'relative', marginBottom: '12px' }}>
                        <div style={{ width: '82%', height: '100%', background: 'var(--primary)', borderRadius: '100px' }}></div>
                    </div>
                    <p style={{ color: '#64748B', fontSize: '0.85rem', lineHeight: 1.5 }}>
                        Excellent! Your lead volume is <span style={{ color: '#10B981', fontWeight: 600 }}>82% of the way</span> to your monthly goal.
                    </p>
                </div>

                <div className="card">
                    <div style={{ marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#212121', marginBottom: '4px' }}>Lead Quality Score</h3>
                        <p style={{ fontSize: '0.9rem', color: '#64748B' }}>Accuracy & verification metrics</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', marginBottom: '24px' }}>
                        <div>
                            <p style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 500, marginBottom: '8px' }}>Average Quality</p>
                            <h4 style={{ fontSize: '2rem', fontWeight: 800, color: '#396AFC' }}>9.2/10</h4>
                        </div>
                        <div>
                            <p style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 500, marginBottom: '8px' }}>Verification Rate</p>
                            <h4 style={{ fontSize: '2rem', fontWeight: 800, color: '#10B981' }}>98%</h4>
                        </div>
                    </div>

                    <div style={{ padding: '16px', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                        <p style={{ color: '#212121', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>Verification Update</p>
                        <p style={{ color: '#64748B', fontSize: '0.8rem', lineHeight: 1.4 }}>
                            Our new AI-driven verification engine improved lead accuracy by 6.2% since your last review.
                        </p>
                    </div>
                </div>
            </div>

            {/* Lead Type Breakdown */}
            <div className="card">
                <div style={{ marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#212121', marginBottom: '4px' }}>Leads by Category</h3>
                    <p style={{ fontSize: '0.9rem', color: '#64748B' }}>Breakdown of lead sources and types</p>
                </div>

                <div className="grid grid-cols-4" style={{ gap: '24px' }}>
                    <div style={{ padding: '24px', background: '#F8FAFC', borderRadius: '20px', textAlign: 'center', border: '1px solid #E2E8F0' }}>
                        <p style={{ fontSize: '2.5rem', fontWeight: 800, color: '#396AFC', marginBottom: '4px' }}>{stats.byType.web}</p>
                        <p style={{ color: '#64748B', fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase' }}>Web Development</p>
                    </div>
                    <div style={{ padding: '24px', background: '#F8FAFC', borderRadius: '20px', textAlign: 'center', border: '1px solid #E2E8F0' }}>
                        <p style={{ fontSize: '2.5rem', fontWeight: 800, color: '#10B981', marginBottom: '4px' }}>{stats.byType.seo}</p>
                        <p style={{ color: '#64748B', fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase' }}>SEO & SEM</p>
                    </div>
                    <div style={{ padding: '24px', background: '#F8FAFC', borderRadius: '20px', textAlign: 'center', border: '1px solid #E2E8F0' }}>
                        <p style={{ fontSize: '2.5rem', fontWeight: 800, color: '#F59E0B', marginBottom: '4px' }}>{stats.byType.app}</p>
                        <p style={{ color: '#64748B', fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase' }}>App Development</p>
                    </div>
                    <div style={{ padding: '24px', background: '#F8FAFC', borderRadius: '20px', textAlign: 'center', border: '1px solid #E2E8F0' }}>
                        <p style={{ fontSize: '2.5rem', fontWeight: 800, color: '#8B5CF6', marginBottom: '4px' }}>{stats.byType.smo}</p>
                        <p style={{ color: '#64748B', fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase' }}>Social Media</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

