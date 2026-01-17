import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLeads } from '../../context/LeadContext';
import { useAuth } from '../../context/AuthContext';
import { useFields } from '../../context/FieldContext';
import PortalHeader from '../../components/common/PortalHeader';
import { Save, AlertTriangle, CheckCircle, ArrowLeft, Target, Sparkles } from 'lucide-react';

export default function AddLead() {
    const { addLead } = useLeads();
    const { user } = useAuth();
    const { getFieldsByOrder } = useFields();
    const navigate = useNavigate();

    const fields = getFieldsByOrder();

    const [formData, setFormData] = useState({});
    const [leadType, setLeadType] = useState('web');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (fieldKey, value) => {
        setFormData(prev => ({ ...prev, [fieldKey]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const { lead, isDuplicate, duplicateOf } = addLead(formData, user.id, leadType);

        if (isDuplicate) {
            setResult({
                type: 'warning',
                message: `Data collision detected! This record matches an existing entity (${duplicateOf.data.company_name}). Lead assigned with duplicate flag.`,
                leadId: lead.id,
            });
        } else {
            setResult({
                type: 'success',
                message: 'Data ingestion successful! The lead has been registered in the secure repository.',
                leadId: lead.id,
            });
        }

        setLoading(false);

        // Reset form after success
        setTimeout(() => {
            setFormData({});
            setResult(null);
        }, 5000);
    };

    const renderField = (field) => {
        const value = formData[field.key] || '';
        const baseStyle = {
            padding: '12px 16px',
            border: '1px solid #E2E8F0',
            width: '100%',
            fontSize: '0.9rem',
            fontWeight: 500,
            color: '#212121'
        };

        switch (field.type) {
            case 'textarea':
                return (
                    <textarea
                        className="capsule"
                        value={value}
                        onChange={(e) => handleChange(field.key, e.target.value)}
                        required={field.required}
                        rows={3}
                        style={{ ...baseStyle, borderRadius: '16px', resize: 'vertical', minHeight: '100px' }}
                        placeholder={`Provide detailed ${field.name.toLowerCase()}...`}
                    />
                );

            case 'dropdown':
                return (
                    <select
                        className="capsule"
                        value={value}
                        onChange={(e) => handleChange(field.key, e.target.value)}
                        required={field.required}
                        style={{ ...baseStyle, appearance: 'auto' }}
                    >
                        <option value="">Select {field.name}</option>
                        {field.options?.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                );

            case 'date':
                return (
                    <input
                        type="date"
                        className="capsule"
                        value={value}
                        onChange={(e) => handleChange(field.key, e.target.value)}
                        required={field.required}
                        style={baseStyle}
                    />
                );

            default:
                return (
                    <input
                        type={field.type === 'email' ? 'email' : field.type === 'phone' ? 'tel' : field.type === 'url' ? 'url' : 'text'}
                        className="capsule"
                        value={value}
                        onChange={(e) => handleChange(field.key, e.target.value)}
                        required={field.required}
                        style={baseStyle}
                        placeholder={`Enter ${field.name.toLowerCase()}`}
                    />
                );
        }
    };

    return (
        <div className="animate-fadeIn">
            <PortalHeader
                title="Direct Lead Ingestion"
                subtitle="Manually register high-intent prospects into the central intelligence network"
            />

            <button
                onClick={() => navigate('/employee')}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'none',
                    border: 'none',
                    color: '#64748B',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    marginBottom: '24px',
                    padding: 0
                }}
            >
                <ArrowLeft size={16} /> Back to Control Center
            </button>

            {/* Result Message */}
            {result && (
                <div style={{
                    background: result.type === 'success' ? '#F0FDF4' : '#FFFBEB',
                    border: `1px solid ${result.type === 'success' ? '#BBF7D0' : '#FEF3C7'}`,
                    borderRadius: '20px',
                    padding: '20px 24px',
                    marginBottom: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)',
                    animation: 'slideDown 0.3s ease-out'
                }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                    }}>
                        {result.type === 'success' ? (
                            <CheckCircle size={20} style={{ color: '#22C55E' }} />
                        ) : (
                            <AlertTriangle size={20} style={{ color: '#F59E0B' }} />
                        )}
                    </div>
                    <div>
                        <h4 style={{ margin: '0 0 2px 0', fontSize: '0.95rem', fontWeight: 800, color: result.type === 'success' ? '#166534' : '#92400E' }}>
                            {result.type === 'success' ? 'Operation Success' : 'System Notice'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 500, color: result.type === 'success' ? '#166534' : '#92400E', opacity: 0.8 }}>
                            {result.message}
                        </p>
                    </div>
                </div>
            )}

            <div className="table-container" style={{ padding: '40px' }}>
                <form onSubmit={handleSubmit}>
                    {/* Lead Type Selection */}
                    <div style={{ marginBottom: '40px' }}>
                        <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '16px' }}>
                            Target Industry Focus
                        </label>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                            {['web', 'seo', 'app', 'smo'].map(type => (
                                <label key={type} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    padding: '12px 20px',
                                    background: leadType === type ? '#212121' : 'white',
                                    border: `1px solid ${leadType === type ? '#212121' : '#E2E8F0'}`,
                                    borderRadius: '14px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    boxShadow: leadType === type ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
                                }}>
                                    <input
                                        type="radio"
                                        name="leadType"
                                        value={type}
                                        checked={leadType === type}
                                        onChange={(e) => setLeadType(e.target.value)}
                                        style={{ display: 'none' }}
                                    />
                                    <Target size={16} style={{ color: leadType === type ? '#396AFC' : '#64748B' }} />
                                    <span style={{
                                        textTransform: 'uppercase',
                                        fontSize: '0.8rem',
                                        fontWeight: 800,
                                        color: leadType === type ? 'white' : '#475569',
                                    }}>
                                        {type}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div style={{ height: '1px', background: '#F1F5F9', marginBottom: '40px' }}></div>

                    {/* Dynamic Fields */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '32px',
                    }}>
                        {fields.map(field => (
                            <div key={field.id} className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" style={{ fontWeight: 700, color: '#475569', fontSize: '0.85rem', marginBottom: '10px' }}>
                                    {field.name} {field.required && <span style={{ color: '#EF4444' }}>*</span>}
                                </label>
                                {renderField(field)}
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '56px', display: 'flex', gap: '16px' }}>
                        <button
                            type="submit"
                            className="btn btn-primary capsule"
                            style={{ background: '#212121', height: '48px', padding: '0 32px', display: 'flex', alignItems: 'center', gap: '12px', minWidth: '180px' }}
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="spinner" style={{ width: '20px', height: '20px', borderTopColor: 'white' }} />
                            ) : (
                                <>
                                    <Sparkles size={18} />
                                    <span style={{ fontWeight: 800 }}>Execute Ingestion</span>
                                </>
                            )}
                        </button>
                        <button
                            type="button"
                            className="btn capsule"
                            style={{ background: 'white', border: '1px solid #E2E8F0', height: '48px', padding: '0 32px', color: '#64748B', fontWeight: 700 }}
                            onClick={() => navigate('/employee')}
                        >
                            Discard
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

