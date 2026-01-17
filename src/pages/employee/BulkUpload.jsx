import { useState, useRef } from 'react';
import { useLeads } from '../../context/LeadContext';
import { useAuth } from '../../context/AuthContext';
import { useFields } from '../../context/FieldContext';
import Table from '../../components/common/Table';
import PortalHeader from '../../components/common/PortalHeader';
import { Upload, FileSpreadsheet, CheckCircle, AlertTriangle, Download, Target, FileText, Sparkles, Database } from 'lucide-react';

export default function BulkUpload() {
    const { addBulkLeads } = useLeads();
    const { user } = useAuth();
    const { fields } = useFields();
    const fileInputRef = useRef(null);

    const [leadType, setLeadType] = useState('web');
    const [preview, setPreview] = useState(null);
    const [uploadResult, setUploadResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const text = event.target.result;
            const rows = text.split('\n');
            const headers = rows[0].split(',').map(h => h.trim().toLowerCase().replace(/\s+/g, '_'));

            const leads = [];
            for (let i = 1; i < rows.length; i++) {
                if (!rows[i].trim()) continue;

                const values = rows[i].split(',').map(v => v.trim());
                const lead = {};

                headers.forEach((header, index) => {
                    lead[header] = values[index] || '';
                });

                leads.push(lead);
            }

            setPreview({ headers, leads });
            setUploadResult(null);
        };
        reader.readAsText(file);
    };

    const handleUpload = () => {
        if (!preview?.leads?.length) return;

        setLoading(true);

        const newLeads = addBulkLeads(preview.leads, user.id, leadType);
        const duplicates = newLeads.filter(l => l.isDuplicate);

        setUploadResult({
            total: newLeads.length,
            duplicates: duplicates.length,
            success: newLeads.length - duplicates.length,
        });

        setLoading(false);
        setPreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const downloadTemplate = () => {
        const headers = fields.map(f => f.name).join(',');
        const sampleRow = fields.map(f => {
            switch (f.key) {
                case 'email': return 'example@company.com';
                case 'phone': return '+1-555-0123';
                case 'website': return 'https://example.com';
                default: return `Sample ${f.name}`;
            }
        }).join(',');

        const csv = `${headers}\n${sampleRow}`;
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'lead_template.csv';
        a.click();
    };

    const previewColumns = preview ?
        preview.headers.slice(0, 5).map(header => ({
            key: header,
            header: header.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        })) : [];

    return (
        <div className="animate-fadeIn">
            <PortalHeader
                title="Mass Ingestion Utility"
                subtitle="High-velocity data processing for bulk lead repository expansion"
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '32px' }}>
                <button
                    className="capsule"
                    onClick={downloadTemplate}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'white',
                        border: '1px solid #E2E8F0',
                        padding: '10px 20px',
                        color: '#64748B',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        cursor: 'pointer'
                    }}
                >
                    <Download size={16} />
                    Acquire CSV Schema
                </button>
            </div>

            {/* Upload Result */}
            {uploadResult && (
                <div style={{
                    background: '#F0F9FF',
                    border: '1px solid #BAE6FD',
                    borderRadius: '24px',
                    padding: '32px',
                    marginBottom: '32px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                        <CheckCircle size={24} style={{ color: '#0EA5E9' }} />
                        <span style={{ color: '#0369A1', fontWeight: 800, fontSize: '1.1rem' }}>
                            Mass Import Operation Finalized
                        </span>
                    </div>
                    <div style={{ display: 'flex', gap: '48px' }}>
                        <div>
                            <p style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>Batch Total</p>
                            <p style={{ fontSize: '2rem', fontWeight: 800, color: '#212121', margin: 0 }}>{uploadResult.total}</p>
                        </div>
                        <div>
                            <p style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>Verified Unique</p>
                            <p style={{ fontSize: '2rem', fontWeight: 800, color: '#10B981', margin: 0 }}>{uploadResult.success}</p>
                        </div>
                        <div>
                            <p style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>Conflicts Masked</p>
                            <p style={{ fontSize: '2rem', fontWeight: 800, color: '#F59E0B', margin: 0 }}>{uploadResult.duplicates}</p>
                        </div>
                    </div>
                </div>
            )}

            <div className="table-container" style={{ padding: '40px' }}>
                {/* Lead Type Selection */}
                <div style={{ marginBottom: '40px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '16px' }}>
                        Dataset Classification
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

                {/* File Upload Area */}
                <div
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                        border: '2px dashed #E2E8F0',
                        borderRadius: '24px',
                        padding: '64px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        background: '#F8FAFC',
                        marginBottom: preview ? '40px' : '0'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#396AFC';
                        e.currentTarget.style.background = '#F0F9FF';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#E2E8F0';
                        e.currentTarget.style.background = '#F8FAFC';
                    }}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".csv"
                        onChange={handleFileSelect}
                        style={{ display: 'none' }}
                    />
                    <div style={{ width: '64px', height: '64px', borderRadius: '20px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', color: '#396AFC' }}>
                        <Upload size={32} />
                    </div>
                    <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#212121', marginBottom: '8px' }}>
                        Initiate CSV Asset Selection
                    </p>
                    <p style={{ color: '#64748B', fontSize: '0.9rem', fontWeight: 500 }}>
                        Click to browse local storage or drag-and-drop file here
                    </p>
                </div>

                {/* Preview */}
                {preview && (
                    <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: '24px',
                            background: '#F1F5F9',
                            padding: '16px 24px',
                            borderRadius: '16px'
                        }}>
                            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 800, color: '#212121', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Database size={20} style={{ color: '#396AFC' }} />
                                Pre-Ingestion Scan: {preview.leads.length} Records Detected
                            </h3>
                            <button
                                className="btn btn-primary capsule"
                                style={{ background: '#212121', padding: '10px 24px' }}
                                onClick={handleUpload}
                                disabled={loading}
                            >
                                {loading ? (
                                    <span className="spinner" style={{ width: '18px', height: '18px', borderTopColor: 'white' }} />
                                ) : (
                                    <>
                                        <Sparkles size={18} />
                                        Commit Import
                                    </>
                                )}
                            </button>
                        </div>

                        <Table
                            columns={previewColumns}
                            data={preview.leads.slice(0, 5)}
                            emptyMessage="Data validation failed: No records found."
                        />

                        {preview.leads.length > 5 && (
                            <p style={{
                                color: '#64748B',
                                textAlign: 'center',
                                marginTop: '24px',
                                fontSize: '0.85rem',
                                fontWeight: 700,
                            }}>
                                <span style={{ opacity: 0.5 }}>Truncated preview:</span> +{preview.leads.length - 5} additional entities suppressed.
                            </p>
                        )}
                    </div>
                )}
            </div>

            {/* Rules */}
            <div style={{
                marginTop: '32px',
                padding: '32px',
                background: '#212121',
                borderRadius: '24px',
                color: 'white',
                display: 'flex',
                gap: '24px',
                alignItems: 'flex-start'
            }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#396AFC', flexShrink: 0 }}>
                    <FileText size={24} />
                </div>
                <div>
                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1rem', fontWeight: 800 }}>Standard Operating Procedures for Bulk Ingestion:</h4>
                    <ul style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', fontWeight: 500, paddingLeft: '20px', lineHeight: 1.8 }}>
                        <li>The primary header row must align with the system-defined schema pointers.</li>
                        <li>Critical identification fields (Company, Email, Phone) are mandatory for verification.</li>
                        <li>Automated deduping is active; legacy records will be prioritized over new imports.</li>
                        <li>Use the "Schema Template" for guaranteed structural compatibility.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

