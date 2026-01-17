import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import PortalHeader from '../../components/common/PortalHeader';
import { Plus, Edit2, Trash2, Mail, Phone, Shield, User } from 'lucide-react';

export default function EmployeeManagement() {
    const { getUsersByRole, addUser, updateUser, deleteUser } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const employees = getUsersByRole('employee');

    const handleOpenModal = (employee = null) => {
        setError('');
        setSuccess('');
        if (employee) {
            setEditingEmployee(employee);
            setFormData({
                name: employee.name,
                email: employee.email,
                phone: employee.phone || '',
                password: '',
            });
        } else {
            setEditingEmployee(null);
            setFormData({ name: '', email: '', phone: '', password: '' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        let result;
        if (editingEmployee) {
            const updates = { ...formData };
            if (!updates.password) delete updates.password;
            result = updateUser(editingEmployee.id, updates);
        } else {
            result = addUser({
                ...formData,
                role: 'employee',
                company: 'Global Digital Projects',
            });
        }

        if (result.success) {
            setSuccess(editingEmployee ? 'Employee updated successfully!' : 'Employee added successfully!');
            setTimeout(() => {
                setIsModalOpen(false);
                setFormData({ name: '', email: '', phone: '', password: '' });
                setSuccess('');
            }, 1000);
        } else {
            setError(result.error);
        }
    };

    const handleDelete = (employeeId) => {
        if (confirm('Are you sure you want to delete this employee?')) {
            deleteUser(employeeId);
        }
    };

    const columns = [
        {
            key: 'name',
            header: 'Team Member',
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
                        <p style={{ fontSize: '0.8rem', color: '#64748B' }}>Internal Staff</p>
                    </div>
                </div>
            )
        },
        {
            key: 'email', header: 'Contact', render: (val, row) => (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#475569' }}>
                        <Mail size={14} /> {val}
                    </span>
                    {row.phone && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#94A3B8' }}>
                            <Smartphone size={14} /> {row.phone}
                        </span>
                    )}
                </div>
            )
        },
        {
            key: 'createdAt', header: 'Staff Since', render: (val) => (
                <span style={{ color: '#64748B', fontSize: '0.85rem' }}>
                    {val ? new Date(val).toLocaleDateString() : 'N/A'}
                </span>
            )
        },
        {
            key: 'password',
            header: 'Security Key',
            render: (val) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748B' }}>
                    <Shield size={14} />
                    <span style={{ fontSize: '0.85rem', fontFamily: 'monospace' }}>{val}</span>
                </div>
            )
        },
        {
            key: 'actions', header: 'Control', render: (_, row) => (
                <div style={{ display: 'flex', gap: '8px' }}>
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

    const tableData = employees.map(emp => ({
        ...emp,
        actions: null,
    }));

    return (
        <div className="animate-fadeIn">
            <PortalHeader
                title="Internal Team"
                subtitle="Manage employee access and lead generation permissions"
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '32px' }}>
                <button className="btn btn-primary capsule" style={{ background: '#212121' }} onClick={() => handleOpenModal()}>
                    <Plus size={18} /> Add Team Member
                </button>
            </div>

            <div className="table-container">
                <Table
                    columns={columns}
                    data={tableData}
                    emptyMessage="No employees registered yet."
                />
            </div>

            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingEmployee ? 'Staff Profile Configuration' : 'Register Team Member'}
                footer={
                    <>
                        <button className="btn capsule" style={{ background: 'white', border: '1px solid #E2E8F0', color: '#64748B' }} onClick={() => setIsModalOpen(false)}>
                            Discard
                        </button>
                        <button className="btn btn-primary capsule" style={{ background: '#212121', minWidth: '140px' }} onClick={handleSubmit} disabled={!!success}>
                            {success ? 'Success!' : editingEmployee ? 'Update Profile' : 'Confirm Registration'}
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
                    <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>Full Name</label>
                        <input
                            type="text"
                            className="capsule"
                            style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%' }}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            placeholder="Alex Thompson"
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div className="form-group">
                            <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>Work Email</label>
                            <input
                                type="email"
                                className="capsule"
                                style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%' }}
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                placeholder="name@globaldigitalprojects.com"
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

                    <div className="form-group">
                        <label className="form-label" style={{ fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>
                            Secure Password {editingEmployee && '(Leave empty to keep current)'}
                        </label>
                        <input
                            type="password"
                            className="capsule"
                            style={{ padding: '12px 16px', border: '1px solid #E2E8F0', width: '100%' }}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required={!editingEmployee}
                            placeholder="••••••••"
                        />
                    </div>
                </form>
            </Modal>
        </div>
    );
}

