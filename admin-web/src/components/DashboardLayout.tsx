import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { AdminRole } from '@/types';
import './DashboardLayout.css';

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { admin, logout, fetchCurrentAdmin } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!admin) {
      fetchCurrentAdmin();
    }
  }, [admin, fetchCurrentAdmin]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    {
      path: '/',
      label: 'Dashboard',
      icon: '📊',
      exact: true,
    },
    {
      path: '/admins',
      label: 'Admin Management',
      icon: '👥',
      roles: [AdminRole.SUPER_ADMIN],
    },
    {
      path: '/documents',
      label: 'Document Verification',
      icon: '📄',
      roles: [AdminRole.DV, AdminRole.SUPER_ADMIN],
    },
    {
      path: '/grading',
      label: 'Grading Workflow',
      icon: '📝',
      roles: [AdminRole.DV, AdminRole.SV, AdminRole.PGA, AdminRole.SGA, AdminRole.FGA, AdminRole.GAP, AdminRole.SUPER_ADMIN],
    },
    {
      path: '/projects',
      label: 'Project Verification',
      icon: '🏗️',
    },
  ];

  const visibleNavItems = navItems.filter(
    (item) => !item.roles || admin?.is_super_admin || item.roles.includes(admin?.role as AdminRole)
  );

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>Arissar Admin</h2>
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>

        <nav className="sidebar-nav">
          {visibleNavItems.map((item) => {
            const isActive = item.exact
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path) && item.path !== '/';

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                {sidebarOpen && <span className="nav-label">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          {admin && (
            <div className="admin-info">
              <div className="admin-avatar">
                {admin.full_name.charAt(0).toUpperCase()}
              </div>
              {sidebarOpen && (
                <div className="admin-details">
                  <div className="admin-name">{admin.full_name}</div>
                  <div className="admin-role">{admin.role}</div>
                </div>
              )}
            </div>
          )}
          <button
            className="logout-button"
            onClick={handleLogout}
            title="Logout"
          >
            <span>🚪</span>
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
