import { AlertTriangle } from 'lucide-react';

export default function Table({
    columns,
    data,
    onRowClick,
    emptyMessage = 'No data available',
    isRowDuplicate = () => false,
}) {
    if (!data || data.length === 0) {
        return (
            <div className="table-container">
                <div style={{
                    padding: '64px 24px',
                    textAlign: 'center',
                    color: '#94A3B8',
                    fontSize: '0.95rem'
                }}>
                    <div style={{ marginBottom: '16px', opacity: 0.5 }}>
                        <AlertTriangle size={48} style={{ margin: '0 auto' }} />
                    </div>
                    {emptyMessage}
                </div>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="table">
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key} style={{ width: col.width }}>
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, rowIndex) => {
                        const isDuplicate = isRowDuplicate(row);
                        return (
                            <tr
                                key={row.id || rowIndex}
                                onClick={() => onRowClick && onRowClick(row)}
                                style={{
                                    cursor: onRowClick ? 'pointer' : 'default',
                                    background: isDuplicate ? 'rgba(239, 68, 68, 0.02)' : 'transparent'
                                }}
                            >
                                {columns.map((col) => (
                                    <td key={col.key}>
                                        {col.key === 'duplicate_status' && isDuplicate ? (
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
                                        ) : col.render ? (
                                            col.render(row[col.key], row)
                                        ) : (
                                            row[col.key] ?? '-'
                                        )}
                                    </td>
                                ))}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

