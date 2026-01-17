import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { FieldProvider } from './context/FieldContext';
import { LeadProvider } from './context/LeadContext';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Auth Pages
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import EmployeeManagement from './pages/admin/EmployeeManagement';
import ClientManagement from './pages/admin/ClientManagement';
import LeadManagement from './pages/admin/LeadManagement';
import FieldManager from './pages/admin/FieldManager';

// Employee Pages
import EmployeeLayout from './pages/employee/EmployeeLayout';
import EmployeeDashboard from './pages/employee/Dashboard';
import AddLead from './pages/employee/AddLead';
import BulkUpload from './pages/employee/BulkUpload';
import MyLeads from './pages/employee/MyLeads';

// Client Pages
import ClientLayout from './pages/client/ClientLayout';
import ClientDashboard from './pages/client/Dashboard';
import ClientLeads from './pages/client/Leads';
import ExportLeads from './pages/client/Export';
import LeadHistory from './pages/client/History';

// Landing Pages
import Home from './pages/landing/Home';
import Services from './pages/landing/Services';
import Pricing from './pages/landing/Pricing';
import About from './pages/landing/About';

import './index.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <FieldProvider>
          <LeadProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="employees" element={<EmployeeManagement />} />
                <Route path="clients" element={<ClientManagement />} />
                <Route path="leads" element={<LeadManagement />} />
                <Route path="fields" element={<FieldManager />} />
              </Route>

              {/* Employee Routes */}
              <Route
                path="/employee"
                element={
                  <ProtectedRoute allowedRoles={['employee']}>
                    <EmployeeLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<EmployeeDashboard />} />
                <Route path="add-lead" element={<AddLead />} />
                <Route path="bulk-upload" element={<BulkUpload />} />
                <Route path="my-leads" element={<MyLeads />} />
              </Route>

              {/* Client Routes */}
              <Route
                path="/client"
                element={
                  <ProtectedRoute allowedRoles={['client']}>
                    <ClientLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<ClientDashboard />} />
                <Route path="leads" element={<ClientLeads />} />
                <Route path="export" element={<ExportLeads />} />
                <Route path="history" element={<LeadHistory />} />
              </Route>

              {/* Catch all */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </LeadProvider>
        </FieldProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
