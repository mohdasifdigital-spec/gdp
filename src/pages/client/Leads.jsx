import { useState } from 'react';
import { useLeads } from '../../context/LeadContext';
import { useAuth } from '../../context/AuthContext';
import { useFields } from '../../context/FieldContext';
import Table from '../../components/common/Table';
import PortalHeader from '../../components/common/PortalHeader';
import { Filter, AlertTriangle, Download, Database } from 'lucide-react';

export default function ClientLeads() {
    const { getLeadsByClient } = useLeads();
    const { user } = useAuth();
    const { fields } = useFields();
    const [filter, setFilter] = useState({ type: '' });

    // Get visible fields for this client
    const visibleFieldIds = user.visibleFields || [];
    const visibleFields = fields.filter(f => visibleFieldIds.includes(f.id));

    let myLeads = getLeadsByClient(user.id);

    // Apply filters
    if (filter.type) myLeads = myLeads.filter(l => l.leadType === filter.type);

    // Sort by date
    myLeads = [...myLeads].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Build columns based on visible fields
    const columns = [
        ...visibleFields.slice(0, 6).map(field => ({
            key: field.key,
            header: field.name,
            render: (_, row) => (
                <span style={{ fontWeight: 500, color: '#212121' }}>{row.data[field.key] || '-'}</span>
            ),
        })),
        {
            key: 'leadType', header: 'Category', render: (val) => (
                <span style={{
                    padding: '4px 12px',
                    borderRadius: '8px',
                    background: '#F1F5F9',
                    color: '#475569',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase'
                }}>
                    {val}
                </span>
            )
        },
        {
            key: 'duplicate_status', header: 'Verification', render: (_, row) =>
                row.isDuplicate ? (
                    <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px',
                        background: '#FEF2F2',
                        color: '#EF4444',
                        borderRadius: '8px',
                        fontSize: '0.75rem',
                        fontWeight: 700
                    }}>
                        <AlertTriangle size={12} />
                        Duplicate
                    </span>
                ) : (
                    <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px',
                        background: '#DCFCE7',
                        color: '#10B981',
                        borderRadius: '8px',
                        fontSize: '0.75rem',
                        fontWeight: 700
                    }}>
                        Verified Unique
                    </span>
                )
        },
        {
            key: 'createdAt',
            header: 'Generated',
            render: (val) => (
                <span style={{ color: '#64748B', fontSize: '0.85rem' }}>
                    {new Date(val).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
            )
        },
    ];

    return (
        <div className="animate-fadeIn">
            <PortalHeader
                title="Lead Database"
                subtitle="Access and manage all verified leads assigned to your account"
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ position: 'relative' }}>
                        <Filter size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                        <select
                            className="capsule"
                            value={filter.type}
                            onChange={(e) => setFilter({ ...filter, type: e.target.value })}
                            style={{
                                padding: '10px 16px 10px 40px',
                                border: '1px solid #E2E8F0',
                                background: 'white',
                                fontSize: '0.9rem',
                                color: '#212121',
                                fontWeight: 500,
                                cursor: 'pointer'
                            }}
                        >
                            <option value="">All Categories</option>
                            <option value="web">Web Development</option>
                            <option value="seo">SEO & SEM</option>
                            <option value="app">App Development</option>
                            <option value="smo">Social Media</option>
                        </select>
                    </div>

                    <div style={{
                        padding: '4px 12px',
                        background: '#F8FAFC',
                        borderRadius: '100px',
                        border: '1px solid #E2E8F0',
                        fontSize: '0.85rem',
                        color: '#64748B',
                        fontWeight: 500
                    }}>
                        <Database size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }} />
                        {myLeads.length} total leads found
                    </div>
                </div>

                <button className="btn btn-primary capsule" style={{ height: '42px', padding: '0 20px', background: '#212121' }}>
                    <Download size={18} /> Export Results
                </button>
            </div>

            {myLeads.some(l => l.isDuplicate) && (
                <div style={{
                    background: '#FFFBEB',
                    border: '1px solid #FEF3C7',
                    borderRadius: '16px',
                    padding: '16px 24px',
                    marginBottom: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                }}>
                    <AlertTriangle size={20} style={{ color: '#D97706' }} />
                    <span style={{ color: '#92400E', fontSize: '0.9rem', fontWeight: 500 }}>
                        Attention: Some leads are marked as duplicates based on your previous imports. We've highlighted them for your review.
                    </span>
                </div>
            )}

            <div className="table-container">
                <Table
                    columns={columns}
                    data={myLeads}
                    emptyMessage="No leads have been assigned to your account yet."
                    isRowDuplicate={(row) => row.isDuplicate}
                />
            </div>
        </div>
    );
}

