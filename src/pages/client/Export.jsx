import { useState } from 'react';
import { useLeads } from '../../context/LeadContext';
import { useAuth } from '../../context/AuthContext';
import { useFields } from '../../context/FieldContext';
import { Download, FileSpreadsheet, CheckCircle } from 'lucide-react';

export default function ExportLeads() {
    const { getLeadsByClient } = useLeads();
    const { user } = useAuth();
    const { fields } = useFields();
    const [exportType, setExportType] = useState('csv');
    const [includeFields, setIncludeFields] = useState([]);
    const [exported, setExported] = useState(false);

    // Get visible fields for this client
    const visibleFieldIds = user.visibleFields || [];
    const visibleFields = fields.filter(f => visibleFieldIds.includes(f.id));

    const myLeads = getLeadsByClient(user.id);

    const handleFieldToggle = (fieldId) => {
        setIncludeFields(prev =>
            prev.includes(fieldId)
                ? prev.filter(f => f !== fieldId)
                : [...prev, fieldId]
        );
    };

    const handleSelectAll = () => {
        if (includeFields.length === visibleFields.length) {
            setIncludeFields([]);
        } else {
            setIncludeFields(visibleFields.map(f => f.id));
        }
    };

    const handleExport = () => {
        const fieldsToExport = includeFields.length > 0
            ? visibleFields.filter(f => includeFields.includes(f.id))
            : visibleFields;

        // Build CSV content
        const headers = [...fieldsToExport.map(f => f.name), 'Lead Type', 'Date'].join(',');
        const rows = myLeads.map(lead => {
            const values = fieldsToExport.map(f => {
                const val = lead.data[f.key] || '';
                // Escape commas and quotes
                return val.includes(',') || val.includes('"')
                    ? `"${val.replace(/"/g, '""')}"`
                    : val;
            });
            values.push(lead.leadType?.toUpperCase());
            values.push(new Date(lead.createdAt).toLocaleDateString());
            return values.join(',');
        });

        const csv = [headers, ...rows].join('\n');

        // Download
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `leads_export_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();

        setExported(true);
        setTimeout(() => setExported(false), 3000);
    };

    return (
        <div className="animate-fadeIn">
            <div className="header">
                <div>
                    <h1 className="header-title">Export Leads</h1>
                    <p style={{ color: 'var(--text-muted)' }}>
                        Download your leads as CSV file
                    </p>
                </div>
            </div>

            {/* Export Success */}
            {exported && (
                <div style={{
                    background: 'var(--success-bg)',
                    border: '1px solid var(--success)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--spacing-lg)',
                    marginBottom: 'var(--spacing-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-md)',
                }}>
                    <CheckCircle size={24} style={{ color: 'var(--success)' }} />
                    <span style={{ color: 'var(--success)' }}>
                        Leads exported successfully!
                    </span>
                </div>
            )}

            <div className="card">
                {/* Summary */}
                <div style={{
                    background: 'var(--bg-dark)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--spacing-lg)',
                    marginBottom: 'var(--spacing-xl)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-lg)',
                }}>
                    <FileSpreadsheet size={40} style={{ color: 'var(--primary)' }} />
                    <div>
                        <p style={{ fontSize: 'var(--text-lg)', fontWeight: 600 }}>
                            {myLeads.length} leads available for export
                        </p>
                        <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>
                            Select the fields you want to include
                        </p>
                    </div>
                </div>

                {/* Field Selection */}
                <div className="form-group">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--spacing-md)' }}>
                        <label className="form-label" style={{ margin: 0 }}>Select Fields to Export</label>
                        <button
                            className="btn btn-secondary btn-sm"
                            onClick={handleSelectAll}
                        >
                            {includeFields.length === visibleFields.length ? 'Deselect All' : 'Select All'}
                        </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-sm)' }}>
                        {visibleFields.map(field => (
                            <label
                                key={field.id}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--spacing-sm)',
                                    padding: 'var(--spacing-sm) var(--spacing-md)',
                                    background: includeFields.includes(field.id) ? 'var(--primary-light)' : 'var(--bg-dark)',
                                    border: `1px solid ${includeFields.includes(field.id) ? 'var(--primary)' : 'var(--border)'}`,
                                    borderRadius: 'var(--radius-md)',
                                    cursor: 'pointer',
                                    transition: 'all var(--transition-fast)',
                                }}
                            >
                                <input
                                    type="checkbox"
                                    checked={includeFields.includes(field.id)}
                                    onChange={() => handleFieldToggle(field.id)}
                                    style={{ accentColor: 'var(--primary)' }}
                                />
                                <span style={{
                                    color: includeFields.includes(field.id) ? 'white' : 'var(--text-secondary)',
                                    fontSize: 'var(--text-sm)',
                                }}>
                                    {field.name}
                                </span>
                            </label>
                        ))}
                    </div>

                    <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-xs)', marginTop: 'var(--spacing-sm)' }}>
                        {includeFields.length === 0 ? 'All fields will be exported if none selected' : `${includeFields.length} field(s) selected`}
                    </p>
                </div>

                {/* Export Button */}
                <div style={{ marginTop: 'var(--spacing-xl)' }}>
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={handleExport}
                        disabled={myLeads.length === 0}
                    >
                        <Download size={18} />
                        Export as CSV
                    </button>
                </div>
            </div>
        </div>
    );
}
