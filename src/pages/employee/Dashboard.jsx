import { useLeads } from '../../context/LeadContext';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/common/StatCard';
import Table from '../../components/common/Table';
import PortalHeader from '../../components/common/PortalHeader';
import { FileSpreadsheet, TrendingUp, AlertTriangle, Clock, Target, Plus, Download, History } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function EmployeeDashboard() {
    const { leads, getLeadsByEmployee } = useLeads();
    const { user } = useAuth();
    const navigate = useNavigate();

    const myLeads = getLeadsByEmployee(user.id);

    // Calculate stats
    const today = new Date().toDateString();
    const thisWeek = new Date();
    thisWeek.setDate(thisWeek.getDate() - 7);

    const stats = {
        total: myLeads.length,
        today: myLeads.filter(l => new Date(l.createdAt).toDateString() === today).length,
        thisWeek: myLeads.filter(l => new Date(l.createdAt) >= thisWeek).length,
        duplicates: myLeads.filter(l => l.isDuplicate).length,
    };

    // Recent leads
    const recentLeads = [...myLeads]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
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
        {
            key: 'company',
            header: 'Organization',
            render: (val) => (
                <span style={{ fontWeight: 700, color: '#212121' }}>{val}</span>
            )
        },
        { key: 'email', header: 'Contact' },
        {
            key: 'type', header: 'Category', render: (val) => (
                <span style={{
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: '#F0F9FF',
                    color: '#0284C7',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    textTransform: 'uppercase'
                }}>
                    {val}
                </span>
            )
        },
        {
            key: 'status', header: 'Lead Status', render: (val) => {
                const colors = {
                    new: { bg: '#F1F5F9', text: '#64748B' },
                    hot: { bg: '#FEF2F2', text: '#EF4444' },
                    warm: { bg: '#FFFBEB', text: '#D97706' },
                    cold: { bg: '#F0F9FF', text: '#0284C7' }
                };
                const style = colors[val] || colors.new;
                return (
                    <span style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: style.bg,
                        color: style.text,
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        textTransform: 'uppercase'
                    }}>
                        {val}
                    </span>
                );
            }
        },
        {
            key: 'date',
            header: 'Generated',
            render: (val) => (
                <span style={{ color: '#64748B', fontWeight: 500 }}>{val}</span>
            )
        },
    ];

    return (
        <div className="animate-fadeIn">
            <PortalHeader
                title={`Welcome Back, ${user.name.split(' ')[0]}!`}
                subtitle="Track your lead generation performance and manage new prospects"
            />

            {/* Quick Actions */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
                <button
                    onClick={() => navigate('/employee/upload')}
                    className="btn btn-primary capsule"
                    style={{ background: '#212121', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <Plus size={18} /> Direct Input
                </button>
                <button
                    onClick={() => navigate('/employee/bulk-upload')}
                    className="btn capsule"
                    style={{ background: 'white', border: '1px solid #E2E8F0', color: '#212121', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <Download size={18} /> Bulk Ingest (CSV)
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4" style={{ marginBottom: '40px', gap: '24px' }}>
                <StatCard
                    icon={Target}
                    title="Lifecycle Leads"
                    value={stats.total}
                    subtitle="Aggregate performance"
                />
                <StatCard
                    icon={TrendingUp}
                    title="Active Ingestion"
                    value={stats.today}
                    subtitle="Uploaded today"
                />
                <StatCard
                    icon={Clock}
                    title="Rolling Weekly"
                    value={stats.thisWeek}
                    subtitle="Last 7 calendar days"
                />
                <StatCard
                    icon={AlertTriangle}
                    title="Data Integrity"
                    value={stats.duplicates}
                    subtitle="Duplicate records detected"
                />
            </div>

            {/* Recent Leads Table */}
            <div className="table-container">
                <div style={{ padding: '24px 32px', borderBottom: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#212121', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <History size={20} style={{ color: '#396AFC' }} />
                        Recent Data Contributions
                    </h3>
                    <button
                        onClick={() => navigate('/employee/history')}
                        style={{ background: 'none', border: 'none', color: '#396AFC', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}
                    >
                        View Full History →
                    </button>
                </div>
                <Table
                    columns={columns}
                    data={recentLeads}
                    emptyMessage="No recent data submissions found."
                    isRowDuplicate={(row) => row.isDuplicate}
                />
            </div>
        </div>
    );
}

