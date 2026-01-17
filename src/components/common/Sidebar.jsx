import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    Users,
    Building2,
    FileSpreadsheet,
    Settings,
    LogOut,
    Plus,
    Upload,
    Download,
    History,
    ChevronLeft,
    ChevronRight,
    Globe,
} from 'lucide-react';
import { useState } from 'react';

const adminNavItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { path: '/admin/employees', icon: Users, label: 'Employees' },
    { path: '/admin/clients', icon: Building2, label: 'Clients' },
    { path: '/admin/leads', icon: FileSpreadsheet, label: 'All Leads' },
    { path: '/admin/fields', icon: Settings, label: 'Field Manager' },
];

const employeeNavItems = [
    { path: '/employee', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { path: '/employee/add-lead', icon: Plus, label: 'Add Lead' },
    { path: '/employee/bulk-upload', icon: Upload, label: 'Bulk Upload' },
    { path: '/employee/my-leads', icon: FileSpreadsheet, label: 'My Leads' },
];

const clientNavItems = [
    { path: '/client', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { path: '/client/leads', icon: FileSpreadsheet, label: 'My Leads' },
    { path: '/client/export', icon: Download, label: 'Export' },
    { path: '/client/history', icon: History, label: 'History' },
];

export default function Sidebar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);

    const getNavItems = () => {
        switch (user?.role) {
            case 'admin': return adminNavItems;
            case 'employee': return employeeNavItems;
            case 'client': return clientNavItems;
            default: return [];
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = getNavItems();

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`} style={{ background: '#0f172a' }}>
            <div className="sidebar-header" style={{ paddingBottom: collapsed ? '24px' : '40px', paddingTop: '32px' }}>
                <img
                    src="https://globaldigitalprojects.com/wp-content/uploads/2024/06/cropped-Global-DP-Logo-300x90.png"
                    alt="GDP Logo"
                    className="sidebar-logo"
                    style={{
                        width: collapsed ? '36px' : '150px',
                        height: 'auto',
                        filter: 'brightness(0) invert(1)',
                        transition: 'all 0.3s'
                    }}
                />
            </div>

            <nav className="sidebar-nav">
                <NavLink
                    to="/"
                    className="nav-item"
                    style={{ marginBottom: '32px', opacity: 0.7, color: 'white' }}
                >
                    <Globe size={20} />
                    <span className="nav-item-text">View Website</span>
                </NavLink>

                <p style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'rgba(255,255,255,0.4)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '16px',
                    paddingLeft: '18px',
                    display: collapsed ? 'none' : 'block'
                }}>
                    Platform
                </p>

                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.end}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        <span className="nav-item-text">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                {!collapsed && (
                    <div style={{
                        marginBottom: '24px',
                        padding: '16px',
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        border: '1px solid rgba(255,255,255,0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px'
                    }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>
                            {user?.name?.charAt(0)}
                        </div>
                        <div>
                            <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'white', marginBottom: '2px' }}>
                                {user?.name}
                            </p>
                            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'capitalize' }}>
                                {user?.role} Account
                            </p>
                        </div>
                    </div>
                )}

                <button
                    onClick={handleLogout}
                    className="nav-item"
                    style={{ width: '100%', border: 'none', background: 'transparent', cursor: 'pointer', color: '#FDA4AF', paddingLeft: '18px' }}
                >
                    <LogOut size={20} />
                    <span className="nav-item-text">Sign Out</span>
                </button>

                <button
                    className="nav-item"
                    onClick={() => setCollapsed(!collapsed)}
                    style={{
                        width: '100%',
                        border: 'none',
                        background: 'transparent',
                        marginTop: '8px',
                        cursor: 'pointer',
                        justifyContent: collapsed ? 'center' : 'flex-start',
                        padding: collapsed ? '12px 0' : '12px 18px',
                        color: 'rgba(255,255,255,0.5)'
                    }}
                >
                    {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    <span className="nav-item-text">Collapse Menu</span>
                </button>
            </div>
        </aside>
    );
}

