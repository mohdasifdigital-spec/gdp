import { useLeads } from '../../context/LeadContext';
import { useAuth } from '../../context/AuthContext';
import Table from '../../components/common/Table';
import PortalHeader from '../../components/common/PortalHeader';
import { Filter, Search, Building2, Calendar, Target, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';

export default function MyLeads() {
    const { getLeadsByEmployee } = useLeads();
    const { user } = useAuth();
    const [filter, setFilter] = useState({ type: '', status: '' });

    let myLeads = getLeadsByEmployee(user.id);

    // Apply filters
    if (filter.type) myLeads = myLeads.filter(l => l.leadType === filter.type);
    if (filter.status) myLeads = myLeads.filter(l => l.status === filter.status);

    // Sort by date
    myLeads = [...myLeads].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const columns = [
        {
            key: 'company',
            header: 'Organization',
            render: (_, row) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#F1F5F9', color: '#64748B', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
                        <Building2 size={16} style={{ margin: 'auto' }} />
                    </div>
                    <span style={{ fontWeight: 700, color: '#212121', fontSize: '0.85rem' }}>{row.data.company_name}</span>
                </div>
            )
        },
        {
            key: 'email',
            header: 'Contact Email',
            render: (_, row) => (
                <span style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 500 }}>{row.data.email}</span>
            )
        },
        {
            key: 'leadType', header: 'Industry', render: (val) => (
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
            key: 'status', header: 'Sales Pipeline', render: (val) => {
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
            key: 'assignedTo', header: 'Assignment', render: (val) => (
                val ?
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10B981', fontWeight: 700, fontSize: '0.75rem' }}>
                        <CheckCircle2 size={14} /> Assigned
                    </div> :
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94A3B8', fontWeight: 600, fontSize: '0.75rem' }}>
                        <XCircle size={14} /> Pending
                    </div>
            )
        },
        {
            key: 'createdAt',
            header: 'Ingestion Date',
            render: (val) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748B', fontSize: '0.85rem', fontWeight: 500 }}>
                    <Calendar size={14} />
                    {new Date(val).toLocaleDateString()}
                </div>
            )
        },
    ];

    return (
        <div className="animate-fadeIn">
            <PortalHeader
                title="Personal Ingestion History"
                subtitle="Review and track all data contributions associated with your account"
            />

            {/* Filters Bar */}
            <div style={{
                background: 'white',
                padding: '12px 20px',
                borderRadius: '20px',
                border: '1px solid #E2E8F0',
                marginBottom: '32px',
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#64748B' }}>
                    <Filter size={18} />
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Quick Filter</span>
                </div>

                <div style={{ height: '24px', width: '1px', background: '#E2E8F0' }}></div>

                <div style={{ display: 'flex', gap: '16px', flex: 1 }}>
                    <select
                        className="capsule"
                        value={filter.type}
                        onChange={(e) => setFilter({ ...filter, type: e.target.value })}
                        style={{ padding: '8px 16px', border: '1px solid #E2E8F0', fontSize: '0.85rem', fontWeight: 600, color: '#475569', minWidth: '140px' }}
                    >
                        <option value="">Industry Content</option>
                        <option value="web">Web Services</option>
                        <option value="seo">SEO</option>
                        <option value="app">App Dev</option>
                        <option value="smo">SMO</option>
                    </select>

                    <select
                        className="capsule"
                        value={filter.status}
                        onChange={(e) => setFilter({ ...filter, status: e.target.value })}
                        style={{ padding: '8px 16px', border: '1px solid #E2E8F0', fontSize: '0.85rem', fontWeight: 600, color: '#475569', minWidth: '140px' }}
                    >
                        <option value="">Ingestion Status</option>
                        <option value="new">New Entry</option>
                        <option value="hot">Hot Opportunity</option>
                        <option value="warm">Warm Interest</option>
                        <option value="cold">Archive / Cold</option>
                    </select>
                </div>

                <div style={{ color: '#64748B', fontSize: '0.8rem', fontWeight: 700 }}>
                    {myLeads.length} <span style={{ opacity: 0.6 }}>Total Contribution(s)</span>
                </div>
            </div>

            <div className="table-container">
                <Table
                    columns={columns}
                    data={myLeads}
                    emptyMessage="Your ingestion registry is currently empty."
                    isRowDuplicate={(row) => row.isDuplicate}
                />
            </div>
        </div>
    );
}

