import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/services/api';
import { Admin, AdminCreate, AdminRole } from '@/types';
import './AdminManagement.css';

export default function AdminManagement() {
  const queryClient = useQueryClient();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState<Admin | null>(null);
  const [filterRole, setFilterRole] = useState<string>('');

  const { data: admins = [], isLoading } = useQuery({
    queryKey: ['admins', filterRole],
    queryFn: () => adminApi.listAdmins(0, 100, filterRole || undefined),
  });

  const createMutation = useMutation({
    mutationFn: adminApi.createAdmin,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admins'] });
      setShowCreateModal(false);
    },
  });

  const deactivateMutation = useMutation({
    mutationFn: adminApi.deactivateAdmin,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admins'] });
    },
  });

  const handleDeactivate = async (adminId: number) => {
    if (window.confirm('Are you sure you want to deactivate this admin?')) {
      await deactivateMutation.mutateAsync(adminId);
    }
  };

  return (
    <div className="admin-management">
      <div className="page-header">
        <div>
          <h1>Admin Management</h1>
          <p>Create and manage administrator accounts</p>
        </div>
        <button
          className="primary-button"
          onClick={() => setShowCreateModal(true)}
        >
          <span>➕</span> Create Admin
        </button>
      </div>

      <div className="filter-section">
        <label htmlFor="role-filter">Filter by Role:</label>
        <select
          id="role-filter"
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="role-select"
        >
          <option value="">All Roles</option>
          {Object.values(AdminRole).map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="loading">Loading admins...</div>
      ) : (
        <div className="admins-grid">
          {admins.map((admin) => (
            <div key={admin.id} className="admin-card">
              <div className="admin-avatar-large">
                {admin.full_name.charAt(0).toUpperCase()}
              </div>
              <div className="admin-card-content">
                <h3>{admin.full_name}</h3>
                <p className="admin-email">{admin.email}</p>
                <p className="admin-username">@{admin.username}</p>
                <div className="admin-meta">
                  <span className={`role-badge ${admin.role.toLowerCase()}`}>
                    {admin.role}
                  </span>
                  {admin.is_super_admin && (
                    <span className="super-admin-badge">SUPER ADMIN</span>
                  )}
                  <span className={`status-badge ${admin.is_active ? 'active' : 'inactive'}`}>
                    {admin.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div className="admin-card-actions">
                <button
                  className="edit-button"
                  onClick={() => setSelectedAdmin(admin)}
                >
                  Edit
                </button>
                {admin.is_active && !admin.is_super_admin && (
                  <button
                    className="deactivate-button"
                    onClick={() => handleDeactivate(admin.id)}
                  >
                    Deactivate
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showCreateModal && (
        <CreateAdminModal
          onClose={() => setShowCreateModal(false)}
          onSubmit={(data) => createMutation.mutate(data)}
          isLoading={createMutation.isPending}
          error={createMutation.error?.message}
        />
      )}

      {selectedAdmin && (
        <EditAdminModal
          admin={selectedAdmin}
          onClose={() => setSelectedAdmin(null)}
        />
      )}
    </div>
  );
}

function CreateAdminModal({
  onClose,
  onSubmit,
  isLoading,
  error,
}: {
  onClose: () => void;
  onSubmit: (data: AdminCreate) => void;
  isLoading: boolean;
  error?: string;
}) {
  const [formData, setFormData] = useState<AdminCreate>({
    email: '',
    username: '',
    full_name: '',
    password: '',
    role: AdminRole.DV,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Admin</h2>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="admin-form">
          {error && (
            <div className="error-alert">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <div className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                required
                value={formData.full_name}
                onChange={(e) =>
                  setFormData({ ...formData, full_name: e.target.value })
                }
                placeholder="John Doe"
              />
            </div>

            <div className="form-group">
              <label>Username *</label>
              <input
                type="text"
                required
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                placeholder="johndoe"
              />
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="john.doe@arissar.com"
              />
            </div>

            <div className="form-group">
              <label>Password *</label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="Strong password"
                minLength={8}
              />
            </div>

            <div className="form-group full-width">
              <label>Role *</label>
              <select
                required
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value as AdminRole })
                }
              >
                {Object.values(AdminRole)
                  .filter((role) => role !== AdminRole.SUPER_ADMIN)
                  .map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-button" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create Admin'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EditAdminModal({
  admin,
  onClose,
}: {
  admin: Admin;
  onClose: () => void;
}) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Admin</h2>
          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-body">
          <p>Edit functionality coming soon for {admin.full_name}</p>
        </div>
        <div className="modal-actions">
          <button className="secondary-button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
