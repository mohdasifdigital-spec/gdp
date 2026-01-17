import { useState } from 'react';
import { useFields } from '../../context/FieldContext';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import PortalHeader from '../../components/common/PortalHeader';
import { Plus, Edit2, Trash2, GripVertical, Lock, Layout, CheckCircle2, AlertCircle } from 'lucide-react';

export default function FieldManager() {
    const { fields, addField, updateField, deleteField, getFieldsByOrder } = useFields();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingField, setEditingField] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        type: 'text',
        required: false,
        options: '',
    });

    const sortedFields = getFieldsByOrder();

    const handleOpenModal = (field = null) => {
        if (field) {
            setEditingField(field);
            setFormData({
                name: field.name,
                type: field.type,
                required: field.required,
                options: field.options?.join(', ') || '',
            });
        } else {
            setEditingField(null);
            setFormData({ name: '', type: 'text', required: false, options: '' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const fieldData = {
            name: formData.name,
            type: formData.type,
            required: formData.required,
        };

        if (formData.type === 'dropdown' && formData.options) {
            fieldData.options = formData.options.split(',').map(o => o.trim()).filter(Boolean);
        }

        if (editingField) {
            updateField(editingField.id, fieldData);
        } else {
            addField(fieldData);
        }

        setIsModalOpen(false);
    };

    const handleDelete = (fieldId) => {
        const field = fields.find(f => f.id === fieldId);
        if (field?.isDefault) {
            alert('Cannot delete default system fields');
            return;
        }
        if (confirm('Are you sure you want to delete this field?')) {
            deleteField(fieldId);
        }
    };

    const columns = [
        {
            key: 'order', header: 'Rank', width: '80px', render: (val) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748B' }}>
                    <GripVertical size={14} />
                    <span style={{ fontWeight: 700, fontSize: '0.8rem' }}>#{val}</span>
                </div>
            )
        },
        {
            key: 'name', header: 'Field Label', render: (val, row) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontWeight: 700, color: '#212121' }}>{val}</span>
                    {row.isDefault && (
                        <div style={{ padding: '2px 6px', background: '#F1F5F9', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Lock size={10} style={{ color: '#64748B' }} />
                            <span style={{ fontSize: '0.65rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>System</span>
                        </div>
                    )}
                </div>
            )
        },
        {
            key: 'key',
            header: 'Data Pointer',
            render: (val) => (
                <code style={{ fontSize: '0.75rem', color: '#396AFC', background: '#396AFC08', padding: '2px 6px', borderRadius: '4px' }}>{val}</code>
            )
        },
        {
            key: 'type', header: 'Input Type', render: (val) => (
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
            key: 'required', header: 'Requirement', render: (val) => (
                val ?
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#F59E0B' }}>
                        <AlertCircle size={14} />
                        <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Required</span>
                    </div> :
                    <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Optional</span>
            )
        },
        {
            key: 'actions', header: 'Management', render: (_, row) => (
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                        className="capsule"
                        onClick={(e) => { e.stopPropagation(); handleOpenModal(row); }}
                        disabled={row.isDefault}
                        style={{
                            width: '36px',
                            height: '36px',
                            border: '1px solid #E2E8F0',
                            background: row.isDefault ? '#F8FAFC' : 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: row.isDefault ? 'not-allowed' : 'pointer',
                            color: row.isDefault ? '#CBD5E1' : '#396AFC'
                        }}
                    >
                        <Edit2 size={14} />
                    </button>
                    <button
                        className="capsule"
                        onClick={(e) => { e.stopPropagation(); handleDelete(row.id); }}
                        disabled={row.isDefault}
                        style={{
                            width: '36px',
                            height: '36px',
                            border: '1px solid #FEE2E2',
                            background: row.isDefault ? '#F8FAFC' : 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: row.isDefault ? 'not-allowed' : 'pointer',
                            color: row.isDefault ? '#CBD5E1' : '#EF4444'
                        }}
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            )
        },
    ];

    const fieldTypes = [
        { value: 'text', label: 'Single Line Text' },
        { value: 'email', label: 'Email Address' },
        { value: 'phone', label: 'Phone Number' },
        { value: 'url', label: 'Website URL' },
        { value: 'date', label: 'Date Selection' },
        { value: 'textarea', label: 'Multi-line Text' },
        { value: 'dropdown', label: 'Option Dropdown' },
    ];

    return (
        <div className="animate-fadeIn">
            <PortalHeader
                title="Data Schema"
                subtitle="Define and structure custom fields for lead data capture"
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '32px' }}>
                <button className="btn btn-primary capsule" style={{ background: '#212121' }} onClick={() => handleOpenModal()}>
                    <Plus size={18} /> Define New Field
                </button>
            </div>

            <div style={{
                background: '#F8F9FF',
                border: '1px solid #E0E7FF',
                borderRadius: '20px',
                padding: '20px 24px',
                marginBottom: '32px',
                display: 'flex',
                gap: '16px',
                alignItems: 'center'
            }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6366F1', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                    <Layout size={20} />
                </div>
                <div>
                    <h4 style={{ fontWeight: 800, color: '#1E1B4B', margin: '0 0 4px 0', fontSize: '0.95rem' }}>Schema Architecture</h4>
                    <p style={{ color: '#6366F1', fontSize: '0.85rem', fontWeight: 500, margin: 0 }}>
                        System fields are immutable. Custom fields will dynamically appear in data entry forms.
                    </p>
                </div>
            </div>

            <div className="table-container">
                <Table
                    columns={columns}
                    data={sortedFields}
                    emptyMessage="No custom fields defined."
                />
            </div>

            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingField ? 'Modify Field' : 'New Schema Field'}
                footer={
                    <>
                        <button className="btn capsule" style={{ background: 'white', border: '1px solid #E2E8F0', color: '#64748B' }} onClick={() => setIsModalOpen(false)}>
                            Discard
                        </button>
                        <button className="btn btn-primary capsule" style={{ background: '#212121', minWidth: '140px' }} onClick={handleSubmit}>
                            {editingField ? 'Save Changes' : 'Initialize Field'}
                        </button>
                    </>
                }
            >
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>Field Display Name</label>
                        <input
                            type="text"
                            className="capsule"
                            style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%' }}
                            placeholder="e.g. LinkedIn Profile URL"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>Input Methodology</label>
                        <select
                            className="capsule"
                            style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%', appearance: 'auto' }}
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        >
                            {fieldTypes.map(type => (
                                <option key={type.value} value={type.value}>{type.label}</option>
                            ))}
                        </select>
                    </div>

                    {formData.type === 'dropdown' && (
                        <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>Enumerated Options (comma separated)</label>
                            <textarea
                                className="capsule"
                                style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%', borderRadius: '16px', minHeight: '100px' }}
                                placeholder="Low, Medium, High"
                                value={formData.options}
                                onChange={(e) => setFormData({ ...formData, options: e.target.value })}
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                style={{ width: '18px', height: '18px', accentColor: '#396AFC' }}
                                checked={formData.required}
                                onChange={(e) => setFormData({ ...formData, required: e.target.checked })}
                            />
                            <span style={{ fontWeight: 600, color: '#475569', fontSize: '0.9rem' }}>Enforce data requirement</span>
                        </label>
                    </div>
                </form>
            </Modal>
        </div>
    );
}

