import { useState } from 'react';
import { useLeads } from '../../context/LeadContext';
import { useAuth } from '../../context/AuthContext';
import { useFields } from '../../context/FieldContext';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import PortalHeader from '../../components/common/PortalHeader';
import { Filter, UserPlus, Trash2, Eye, Search, ChevronDown, CheckCircle2, AlertTriangle, Building2, Mail, Phone, Calendar } from 'lucide-react';

export default function LeadManagement() {
    const { leads, updateLead, deleteLead, assignLead } = useLeads();
    const { getUsersByRole } = useAuth();
    const { fields } = useFields();
    const [filter, setFilter] = useState({ type: '', status: '', assigned: '' });
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedLead, setSelectedLead] = useState(null);

    const clients = getUsersByRole('client');

    // Apply filters
    let filteredLeads = [...leads];
    if (filter.type) filteredLeads = filteredLeads.filter(l => l.leadType === filter.type);
    if (filter.status) filteredLeads = filteredLeads.filter(l => l.status === filter.status);
    if (filter.assigned === 'assigned') filteredLeads = filteredLeads.filter(l => l.assignedTo);
    if (filter.assigned === 'unassigned') filteredLeads = filteredLeads.filter(l => !l.assignedTo);

    // Sort by date
    filteredLeads.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const handleAssign = (clientId) => {
        if (selectedLead) {
            assignLead(selectedLead.id, clientId);
            setIsAssignModalOpen(false);
            setSelectedLead(null);
        }
    };

    const handleDelete = (leadId) => {
        if (confirm('Are you sure you want to delete this lead?')) {
            deleteLead(leadId);
        }
    };

    const handleStatusChange = (leadId, newStatus) => {
        updateLead(leadId, { status: newStatus });
    };

    const getClientName = (clientId) => {
        const client = clients.find(c => c.id === clientId);
        return client ? client.company || client.name : 'Unassigned';
    };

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
            header: 'Contact Point',
            render: (_, row) => (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 500 }}>{row.data.email}</span>
                    <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{row.data.phone || 'No phone'}</span>
                </div>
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
            key: 'status', header: 'Sales Pipeline', render: (val, row) => {
                const colors = {
                    new: { bg: '#F1F5F9', text: '#64748B' },
                    hot: { bg: '#FEF2F2', text: '#EF4444' },
                    warm: { bg: '#FFFBEB', text: '#D97706' },
                    cold: { bg: '#F0F9FF', text: '#0284C7' }
                };
                const style = colors[val] || colors.new;
                return (
                    <div style={{ position: 'relative' }}>
                        <select
                            value={val}
                            onChange={(e) => handleStatusChange(row.id, e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                appearance: 'none',
                                padding: '4px 24px 4px 10px',
                                fontSize: '0.7rem',
                                fontWeight: 800,
                                borderRadius: '6px',
                                background: style.bg,
                                color: style.text,
                                border: 'none',
                                cursor: 'pointer',
                                textTransform: 'uppercase'
                            }}
                        >
                            <option value="new">New</option>
                            <option value="hot">Hot</option>
                            <option value="warm">Warm</option>
                            <option value="cold">Cold</option>
                        </select>
                        <ChevronDown size={10} style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: style.text }} />
                    </div>
                );
            }
        },
        {
            key: 'assignedTo', header: 'Owner', render: (val) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: val ? '#10B981' : '#CBD5E1' }}></div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: val ? '#212121' : '#94A3B8' }}>
                        {getClientName(val)}
                    </span>
                </div>
            )
        },
        {
            key: 'actions', header: 'Actions', render: (_, row) => (
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                        className="capsule"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedLead(row);
                            setIsDetailModalOpen(true);
                        }}
                        style={{ width: '36px', height: '36px', border: '1px solid #E2E8F0', background: 'white', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#64748B', cursor: 'pointer' }}
                    >
                        <Eye size={14} style={{ margin: 'auto' }} />
                    </button>
                    <button
                        className="capsule"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedLead(row);
                            setIsAssignModalOpen(true);
                        }}
                        style={{ width: '36px', height: '36px', border: '1px solid #E2E8F0', background: 'white', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#396AFC', cursor: 'pointer' }}
                    >
                        <UserPlus size={14} style={{ margin: 'auto' }} />
                    </button>
                    <button
                        className="capsule"
                        onClick={(e) => { e.stopPropagation(); handleDelete(row.id); }}
                        style={{ width: '36px', height: '36px', border: '1px solid #FEE2E2', background: 'white', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#EF4444', cursor: 'pointer' }}
                    >
                        <Trash2 size={14} style={{ margin: 'auto' }} />
                    </button>
                </div>
            )
        },
    ];

    return (
        <div className="animate-fadeIn">
            <PortalHeader
                title="Lead Repository"
                subtitle="Centralized governance for all generated leads and global distribution"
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
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Filters</span>
                </div>

                <div style={{ height: '24px', width: '1px', background: '#E2E8F0' }}></div>

                <div style={{ display: 'flex', gap: '16px', flex: 1 }}>
                    <select
                        className="capsule"
                        value={filter.type}
                        onChange={(e) => setFilter({ ...filter, type: e.target.value })}
                        style={{ padding: '8px 16px', border: '1px solid #E2E8F0', fontSize: '0.85rem', fontWeight: 600, color: '#475569', minWidth: '140px' }}
                    >
                        <option value="">Industry: All</option>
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
                        <option value="">Status: All</option>
                        <option value="new">New Entry</option>
                        <option value="hot">Hot Opportunity</option>
                        <option value="warm">Warm Interest</option>
                        <option value="cold">Archive / Cold</option>
                    </select>

                    <select
                        className="capsule"
                        value={filter.assigned}
                        onChange={(e) => setFilter({ ...filter, assigned: e.target.value })}
                        style={{ padding: '8px 16px', border: '1px solid #E2E8F0', fontSize: '0.85rem', fontWeight: 600, color: '#475569', minWidth: '140px' }}
                    >
                        <option value="">Visibility: All</option>
                        <option value="assigned">Already Assigned</option>
                        <option value="unassigned">Needs Assignment</option>
                    </select>
                </div>

                <div style={{ color: '#64748B', fontSize: '0.8rem', fontWeight: 700 }}>
                    {filteredLeads.length} <span style={{ opacity: 0.6 }}>Results</span>
                </div>
            </div>

            <div className="table-container">
                <Table
                    columns={columns}
                    data={filteredLeads}
                    emptyMessage="No leads matched your current filter criteria."
                    isRowDuplicate={(row) => row.isDuplicate}
                />
            </div>

            {/* Assign Modal */}
            <Modal
                isOpen={isAssignModalOpen}
                onClose={() => setIsAssignModalOpen(false)}
                title="Distribute Lead Opportunity"
                size="md"
            >
                <div style={{ background: '#F8F9FF', padding: '20px', borderRadius: '16px', border: '1px solid #E0E7FF', marginBottom: '24px' }}>
                    <p style={{ color: '#6366F1', fontSize: '0.9rem', fontWeight: 600, margin: 0, lineHeight: 1.5 }}>
                        Select the target client account. Once assigned, the lead data will be immediately visible in their portal based on their visibility profile.
                    </p>
                </div>

                {clients.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px' }}>
                        <p style={{ color: '#94A3B8', fontWeight: 600 }}>No clients found in records.</p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {clients.map(client => (
                            <button
                                key={client.id}
                                className="capsule"
                                onClick={() => handleAssign(client.id)}
                                style={{
                                    padding: '16px 20px',
                                    border: '1px solid #E2E8F0',
                                    background: 'white',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{ textAlign: 'left' }}>
                                    <p style={{ fontWeight: 700, color: '#212121', margin: '0 0 2px 0' }}>{client.company || client.name}</p>
                                    <p style={{ fontSize: '0.75rem', color: '#64748B', margin: 0 }}>Contact: {client.name}</p>
                                </div>
                                <span style={{
                                    padding: '4px 10px',
                                    borderRadius: '6px',
                                    background: '#F5F3FF',
                                    color: '#7C3AED',
                                    fontSize: '0.65rem',
                                    fontWeight: 800,
                                    textTransform: 'uppercase'
                                }}>
                                    {client.plan} Plan
                                </span>
                            </button>
                        ))}
                    </div>
                )}
            </Modal>

            {/* Detail Modal */}
            <Modal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                title="Lead Intelligence Profile"
                size="lg"
            >
                {selectedLead && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                        {selectedLead.isDuplicate && (
                            <div style={{
                                background: '#FEF2F2',
                                border: '1px solid #FEE2E2',
                                borderRadius: '16px',
                                padding: '16px 20px',
                                color: '#EF4444',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                fontWeight: 700,
                                fontSize: '0.9rem'
                            }}>
                                <AlertTriangle size={20} />
                                System Warning: This record is identified as a high-probability duplicate.
                            </div>
                        )}

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                            <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '16px', border: '1px solid #F1F5F9' }}>
                                <label style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: 800, textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Asset Category</label>
                                <span style={{ fontWeight: 700, color: '#396AFC' }}>{selectedLead.leadType?.toUpperCase()}</span>
                            </div>
                            <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '16px', border: '1px solid #F1F5F9' }}>
                                <label style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: 800, textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Pipeline Status</label>
                                <span style={{ fontWeight: 700, color: '#212121', textTransform: 'capitalize' }}>{selectedLead.status}</span>
                            </div>
                            <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '16px', border: '1px solid #F1F5F9' }}>
                                <label style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: 800, textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Ingestion Date</label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#212121' }}>
                                    <Calendar size={14} style={{ color: '#64748B' }} />
                                    {new Date(selectedLead.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#212121', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Search size={18} style={{ color: '#396AFC' }} />
                                Raw Data Payload
                            </h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
                                {fields.map(field => (
                                    <div key={field.id} style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
                                        <label style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                                            {field.name}
                                        </label>
                                        <p style={{ fontWeight: 600, color: '#212121', margin: 0, fontSize: '0.95rem' }}>
                                            {selectedLead.data[field.key] || <span style={{ color: '#CBD5E1', fontWeight: 400 }}>Not provided</span>}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

