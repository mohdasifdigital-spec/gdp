import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useFields } from '../../context/FieldContext';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import PortalHeader from '../../components/common/PortalHeader';
import { Plus, Edit2, Trash2, Settings, Check, X, Shield, Mail, Building2, Smartphone } from 'lucide-react';

export default function ClientManagement() {
    const { getUsersByRole, addUser, updateUser, deleteUser } = useAuth();
    const { fields } = useFields();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isFieldModalOpen, setIsFieldModalOpen] = useState(false);
    const [editingClient, setEditingClient] = useState(null);
    const [selectedClient, setSelectedClient] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        phone: '',
        password: '',
        plan: 'bronze',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const clients = getUsersByRole('client');

    const handleOpenModal = (client = null) => {
        setError('');
        setSuccess('');
        if (client) {
            setEditingClient(client);
            setFormData({
                name: client.name,
                email: client.email,
                company: client.company || '',
                phone: client.phone || '',
                password: '',
                plan: client.plan || 'bronze',
            });
        } else {
            setEditingClient(null);
            setFormData({ name: '', email: '', company: '', phone: '', password: '', plan: 'bronze' });
        }
        setIsModalOpen(true);
    };

    const handleOpenFieldModal = (client) => {
        setSelectedClient(client);
        setIsFieldModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        let result;
        if (editingClient) {
            const updates = { ...formData };
            if (!updates.password) delete updates.password;
            result = updateUser(editingClient.id, updates);
        } else {
            result = addUser({
                ...formData,
                role: 'client',
                visibleFields: fields.map(f => f.id), // All fields visible by default
                planExpiry: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            });
        }

        if (result.success) {
            setSuccess(editingClient ? 'Client updated successfully!' : 'Client added successfully!');
            setTimeout(() => {
                setIsModalOpen(false);
                setFormData({ name: '', email: '', company: '', phone: '', password: '', plan: 'bronze' });
                setSuccess('');
            }, 1000);
        } else {
            setError(result.error);
        }
    };

    const handleToggleField = (fieldId) => {
        if (!selectedClient) return;

        const currentFields = selectedClient.visibleFields || [];
        const newFields = currentFields.includes(fieldId)
            ? currentFields.filter(f => f !== fieldId)
            : [...currentFields, fieldId];

        updateUser(selectedClient.id, { visibleFields: newFields });
        setSelectedClient({ ...selectedClient, visibleFields: newFields });
    };

    const handleDelete = (clientId) => {
        if (confirm('Are you sure you want to delete this client?')) {
            deleteUser(clientId);
        }
    };

    const columns = [
        {
            key: 'name',
            header: 'Client Info',
            render: (_, row) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: '#396AFC10',
                        color: '#396AFC',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700
                    }}>
                        {row.name.charAt(0)}
                    </div>
                    <div>
                        <p style={{ fontWeight: 700, color: '#212121', fontSize: '0.9rem', marginBottom: '2px' }}>{row.name}</p>
                        <p style={{ fontSize: '0.8rem', color: '#64748B' }}>{row.email}</p>
                    </div>
                </div>
            )
        },
        {
            key: 'company',
            header: 'Organization',
            render: (val) => (
                <span style={{ fontWeight: 600, color: '#475569' }}>{val}</span>
            )
        },
        {
            key: 'plan', header: 'Access Plan', render: (val) => {
                const colors = {
                    platinum: { bg: '#F5F3FF', text: '#7C3AED' },
                    gold: { bg: '#FFFBEB', text: '#D97706' },
                    bronze: { bg: '#F0F9FF', text: '#0284C7' }
                };
                const style = colors[val] || colors.bronze;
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
            key: 'planExpiry', header: 'Status', render: (val) => (
                <div>
                    <p style={{ fontSize: '0.85rem', color: '#212121', fontWeight: 500, marginBottom: '2px' }}>Expires</p>
                    <p style={{ fontSize: '0.75rem', color: '#64748B' }}>{val ? new Date(val).toLocaleDateString() : 'N/A'}</p>
                </div>
            )
        },
        {
            key: 'password',
            header: 'Security',
            render: (val) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748B' }}>
                    <Shield size={14} />
                    <span style={{ fontSize: '0.85rem', fontFamily: 'monospace' }}>{val}</span>
                </div>
            )
        },
        {
            key: 'actions', header: 'Management', render: (_, row) => (
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                        className="capsule"
                        onClick={(e) => { e.stopPropagation(); handleOpenFieldModal(row); }}
                        style={{
                            width: '36px',
                            height: '36px',
                            border: '1px solid #E2E8F0',
                            background: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            color: '#64748B'
                        }}
                        title="Field Visibility"
                    >
                        <Settings size={14} />
                    </button>
                    <button
                        className="capsule"
                        onClick={(e) => { e.stopPropagation(); handleOpenModal(row); }}
                        style={{
                            width: '36px',
                            height: '36px',
                            border: '1px solid #E2E8F0',
                            background: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            color: '#396AFC'
                        }}
                    >
                        <Edit2 size={14} />
                    </button>
                    <button
                        className="capsule"
                        onClick={(e) => { e.stopPropagation(); handleDelete(row.id); }}
                        style={{
                            width: '36px',
                            height: '36px',
                            border: '1px solid #FEE2E2',
                            background: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            color: '#EF4444'
                        }}
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            )
        },
    ];

    return (
        <div className="animate-fadeIn">
            <PortalHeader
                title="Portal Clients"
                subtitle="Configure client accounts and manage data visibility settings"
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '32px' }}>
                <button className="btn btn-primary capsule" style={{ background: '#212121' }} onClick={() => handleOpenModal()}>
                    <Plus size={18} /> Add New Client
                </button>
            </div>

            <div className="table-container">
                <Table
                    columns={columns}
                    data={clients}
                    emptyMessage="No clients registered in the system."
                />
            </div>

            {/* Add/Edit Client Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingClient ? 'Account Configuration' : 'Register New Client'}
                footer={
                    <>
                        <button className="btn capsule" style={{ background: 'white', border: '1px solid #E2E8F0', color: '#64748B' }} onClick={() => setIsModalOpen(false)}>
                            Discard
                        </button>
                        <button className="btn btn-primary capsule" style={{ background: '#212121', minWidth: '140px' }} onClick={handleSubmit} disabled={!!success}>
                            {success ? 'Success!' : editingClient ? 'Save Changes' : 'Create Account'}
                        </button>
                    </>
                }
            >
                {error && (
                    <div className="alert-error" style={{ marginBottom: '24px', padding: '16px', borderRadius: '16px', background: '#FEF2F2', color: '#EF4444', border: '1px solid #FEE2E2', fontSize: '0.9rem', fontWeight: 500 }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>Contact Name</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type="text"
                                    className="capsule"
                                    style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%' }}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>Business Name</label>
                            <input
                                type="text"
                                className="capsule"
                                style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%' }}
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                required
                                placeholder="Acme Corp"
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>Email Address</label>
                            <input
                                type="email"
                                className="capsule"
                                style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%' }}
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                placeholder="client@example.com"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>Phone Number</label>
                            <input
                                type="tel"
                                className="capsule"
                                style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%' }}
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="+1 (555) 000-0000"
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>Subscription Plan</label>
                            <select
                                className="capsule"
                                style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%', appearance: 'auto' }}
                                value={formData.plan}
                                onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                            >
                                <option value="bronze">Bronze Plan</option>
                                <option value="gold">Gold Plan</option>
                                <option value="platinum">Platinum Plan</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>
                                Secure Password {editingClient && '(Leave empty to keep current)'}
                            </label>
                            <input
                                type="password"
                                className="capsule"
                                style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%' }}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required={!editingClient}
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                </form>
            </Modal>

            {/* Field Visibility Modal */}
            <Modal
                isOpen={isFieldModalOpen}
                onClose={() => setIsFieldModalOpen(false)}
                title={`Data Governance — ${selectedClient?.company || selectedClient?.name}`}
                size="lg"
            >
                <div style={{ background: '#F8FAFC', padding: '24px', borderRadius: '16px', border: '1px solid #E2E8F0', marginBottom: '32px' }}>
                    <h4 style={{ fontWeight: 800, color: '#212121', marginBottom: '8px' }}>Control Field Access</h4>
                    <p style={{ color: '#64748B', fontSize: '0.9rem', lineHeight: 1.5, margin: 0 }}>
                        Selected fields will be visible to the client in their portal. Unselected fields will be hidden from all lead views and exports to ensure data privacy.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                    {fields.map(field => {
                        const isVisible = selectedClient?.visibleFields?.includes(field.id);
                        return (
                            <div
                                key={field.id}
                                onClick={() => handleToggleField(field.id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '20px 24px',
                                    background: isVisible ? '#ECFDF5' : 'white',
                                    border: `1px solid ${isVisible ? '#10B981' : '#E2E8F0'}`,
                                    borderRadius: '16px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                    boxShadow: isVisible ? '0 4px 6px -1px rgba(16, 185, 129, 0.1)' : 'none'
                                }}
                            >
                                <div>
                                    <p style={{ fontWeight: 700, color: isVisible ? '#065F46' : '#212121', margin: 0 }}>{field.name}</p>
                                    <p style={{ fontSize: '0.75rem', color: isVisible ? '#10B981' : '#64748B', margin: '4px 0 0' }}>Data Key: {field.key}</p>
                                </div>
                                <div style={{
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '50%',
                                    background: isVisible ? '#10B981' : '#F1F5F9',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white'
                                }}>
                                    {isVisible && <Check size={14} />}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Modal>
        </div>
    );
}

