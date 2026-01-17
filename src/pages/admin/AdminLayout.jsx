import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';

export default function AdminLayout() {
    return (
        <div className="app-container">
            <Sidebar />
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}
