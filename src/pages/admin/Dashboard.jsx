import { useLeads } from '../../context/LeadContext';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/common/StatCard';
import Table from '../../components/common/Table';
import PortalHeader from '../../components/common/PortalHeader';
import {
    FileSpreadsheet,
    Users,
    Building2,
    TrendingUp,
    AlertTriangle,
    Clock,
    Plus,
    BarChart
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
    const { leads, getLeadStats } = useLeads();
    const { getUsersByRole } = useAuth();
    const navigate = useNavigate();

    const stats = getLeadStats();
    const employees = getUsersByRole('employee');
    const clients = getUsersByRole('client');

    // Recent leads for table
    const recentLeads = [...leads]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 10)
        .map(lead => ({
            id: lead.id,
            company: lead.data.company_name,
            email: lead.data.email,
            type: lead.leadType?.toUpperCase(),
            status: lead.status,
            isDuplicate: lead.isDuplicate,
            date: new Date(lead.createdAt).toLocaleDateString(),
        }));

    const columns = [
        { key: 'company', header: 'Company', render: (val) => <span style={{ fontWeight: 600, color: '#212121' }}>{val}</span> },
        { key: 'email', header: 'Email' },
        {
            key: 'type', header: 'Category', render: (val) => (
                <span style={{
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: '#F1F5F9',
                    color: '#475569',
                    fontSize: '0.7rem',
                    fontWeight: 700
                }}>{val}</span>
            )
        },
        {
            key: 'status', header: 'Priority', render: (val) => {
                const colors = {
                    new: { bg: '#E0F2FE', text: '#0369A1' },
                    hot: { bg: '#FEE2E2', text: '#B91C1C' },
                    warm: { bg: '#FEF3C7', text: '#B45309' },
                    cold: { bg: '#F1F5F9', text: '#475569' }
                };
                const style = colors[val] || colors.new;
                return <span style={{
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: style.bg,
                    color: style.text,
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    textTransform: 'uppercase'
                }}>{val}</span>;
            }
        },
        { key: 'duplicate_status', header: 'Verification' },
        {
            key: 'date',
            header: 'Date',
            render: (val) => <span style={{ color: '#64748B', fontSize: '0.85rem' }}>{val}</span>
        },
    ];

    return (
        <div className="animate-fadeIn">
            <PortalHeader
                title="Admin Overview"
                subtitle="Performance monitoring and system management"
            />

            <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
                <button
                    onClick={() => navigate('/admin/leads')}
                    className="btn btn-primary capsule"
                    style={{ background: '#212121', height: '48px', padding: '0 24px' }}
                >
                    <Plus size={18} /> Manage All Leads
                </button>
                <button
                    onClick={() => navigate('/admin/fields')}
                    className="btn capsule"
                    style={{ background: 'white', border: '1px solid #E2E8F0', height: '48px', padding: '0 24px', color: '#212121' }}
                >
                    <BarChart size={18} /> Field Configuration
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4" style={{ marginBottom: '32px', gap: '24px' }}>
                <StatCard
                    icon={FileSpreadsheet}
                    title="System Leads"
                    value={stats.total}
                    subtitle={`${stats.today} new today`}
                    color="primary"
                />
                <StatCard
                    icon={Users}
                    title="Active Team"
                    value={employees.length}
                    subtitle="Employees assigned"
                    color="success"
                />
                <StatCard
                    icon={Building2}
                    title="Total Clients"
                    value={clients.length}
                    subtitle="Subscribed portals"
                    color="info"
                />
                <StatCard
                    icon={AlertTriangle}
                    title="Duplicates"
                    value={stats.duplicates}
                    subtitle="Action required"
                    color="error"
                />
            </div>

            <div className="grid grid-cols-2" style={{ gap: '32px', marginBottom: '32px' }}>
                {/* Lead Type Distribution */}
                <div className="card">
                    <div style={{ marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Lead Distribution</h3>
                        <p style={{ fontSize: '0.9rem', color: '#64748B' }}>Breakdown by project category</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        {[
                            { label: 'Web Dev', count: stats.byType.web, color: '#396AFC' },
                            { label: 'SEO/SEM', count: stats.byType.seo, color: '#10B981' },
                            { label: 'App Dev', count: stats.byType.app, color: '#F59E0B' },
                            { label: 'Social Media', count: stats.byType.smo, color: '#8B5CF6' }
                        ].map(item => (
                            <div key={item.label} style={{ padding: '16px', background: '#F8FAFC', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748B' }}>{item.label}</span>
                                    <span style={{ fontSize: '1.25rem', fontWeight: 800, color: item.color }}>{item.count}</span>
                                </div>
                                <div style={{ height: '6px', background: '#E2E8F0', borderRadius: '10px', overflow: 'hidden' }}>
                                    <div style={{
                                        width: `${(item.count / (stats.total || 1)) * 100}%`,
                                        height: '100%',
                                        background: item.color,
                                        borderRadius: '10px'
                                    }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* System Activity */}
                <div className="card">
                    <div style={{ marginBottom: '24px' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>System Health</h3>
                        <p style={{ fontSize: '0.9rem', color: '#64748B' }}>Real-time verification metrics</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.1)' }}>
                            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#10B981', marginBottom: '4px' }}>Data Accuracy</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#065F46' }}>96.8%</p>
                        </div>
                        <div style={{ padding: '16px', background: 'rgba(57, 106, 252, 0.05)', borderRadius: '16px', border: '1px solid rgba(57, 106, 252, 0.1)' }}>
                            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#396AFC', marginBottom: '4px' }}>Avg. Response Time</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1E3A8A' }}>1.2s</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Leads Table */}
            <div className="card">
                <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Clock size={20} /> Recent Leads
                        </h3>
                        <p style={{ fontSize: '0.9rem', color: '#64748B' }}>The latest 10 leads uploaded to the system</p>
                    </div>
                </div>
                <Table
                    columns={columns}
                    data={recentLeads}
                    emptyMessage="No leads have been processed by the system yet."
                    isRowDuplicate={(row) => row.isDuplicate}
                />
            </div>
        </div>
    );
}

