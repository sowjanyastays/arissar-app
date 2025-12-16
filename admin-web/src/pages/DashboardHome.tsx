import { useAuthStore } from '@/stores/authStore';
import './DashboardHome.css';

export default function DashboardHome() {
  const { admin } = useAuthStore();

  return (
    <div className="dashboard-home">
      <div className="dashboard-header">
        <h1>Welcome back, {admin?.full_name}!</h1>
        <p>Here's what's happening with your admin tasks today.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📄</div>
          <div className="stat-content">
            <div className="stat-label">Pending Documents</div>
            <div className="stat-value">0</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <div className="stat-label">Pending Grading</div>
            <div className="stat-value">0</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🏗️</div>
          <div className="stat-content">
            <div className="stat-label">Active Projects</div>
            <div className="stat-value">0</div>
          </div>
        </div>

        {admin?.is_super_admin && (
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <div className="stat-label">Total Admins</div>
              <div className="stat-value">1</div>
            </div>
          </div>
        )}
      </div>

      <div className="info-section">
        <h2>Your Role: {admin?.role}</h2>
        <p>
          {admin?.is_super_admin
            ? 'You have full access to all admin functions and can manage other administrators.'
            : `You have access to ${admin?.role} level tasks and verifications.`}
        </p>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          {admin?.is_super_admin && (
            <a href="/admins" className="action-card">
              <span className="action-icon">👥</span>
              <h3>Manage Admins</h3>
              <p>Create and manage administrator accounts</p>
            </a>
          )}
          <a href="/documents" className="action-card">
            <span className="action-icon">📄</span>
            <h3>Review Documents</h3>
            <p>Verify submitted documents</p>
          </a>
          <a href="/grading" className="action-card">
            <span className="action-icon">📝</span>
            <h3>Grading Workflow</h3>
            <p>Approve and grade submissions</p>
          </a>
          <a href="/projects" className="action-card">
            <span className="action-icon">🏗️</span>
            <h3>Project Verification</h3>
            <p>Review and rate projects</p>
          </a>
        </div>
      </div>
    </div>
  );
}
