import axios from 'axios';
import type {
  Admin,
  AdminCreate,
  AdminUpdate,
  AdminLogin,
  AdminToken,
  DocumentVerification,
  DocumentVerificationUpdate,
  StatisticalVerification,
  GradingWorkflow,
  ApproveGradingRequest,
  PublishGradeRequest,
  ProjectVerification,
  ProjectVerificationDetail,
  ProjectVerificationUpdate,
  ProjectImage,
  ProjectImageCreate,
  ProjectReviewNote,
  ProjectReviewNoteCreate,
  GradingStatus,
} from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const API_V1 = `${API_BASE_URL}/api/v1`;

// Create axios instance
const apiClient = axios.create({
  baseURL: API_V1,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('admin_access_token');
      localStorage.removeItem('admin_refresh_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ========== Admin Management ==========

export const adminApi = {
  login: async (credentials: AdminLogin): Promise<AdminToken> => {
    const { data } = await apiClient.post<AdminToken>('/admin/login', credentials);
    localStorage.setItem('admin_access_token', data.access_token);
    localStorage.setItem('admin_refresh_token', data.refresh_token);
    return data;
  },

  logout: () => {
    localStorage.removeItem('admin_access_token');
    localStorage.removeItem('admin_refresh_token');
  },

  getCurrentAdmin: async (): Promise<Admin> => {
    const { data } = await apiClient.get<Admin>('/admin/me');
    return data;
  },

  listAdmins: async (skip = 0, limit = 100, role?: string): Promise<Admin[]> => {
    const { data } = await apiClient.get<Admin[]>('/admin/', {
      params: { skip, limit, role },
    });
    return data;
  },

  getAdmin: async (adminId: number): Promise<Admin> => {
    const { data } = await apiClient.get<Admin>(`/admin/${adminId}`);
    return data;
  },

  createAdmin: async (adminData: AdminCreate): Promise<Admin> => {
    const { data } = await apiClient.post<Admin>('/admin/', adminData);
    return data;
  },

  updateAdmin: async (adminId: number, adminData: AdminUpdate): Promise<Admin> => {
    const { data } = await apiClient.put<Admin>(`/admin/${adminId}`, adminData);
    return data;
  },

  deactivateAdmin: async (adminId: number): Promise<void> => {
    await apiClient.delete(`/admin/${adminId}`);
  },
};

// ========== Document Verification ==========

export const documentVerificationApi = {
  getPendingDocuments: async (skip = 0, limit = 100): Promise<DocumentVerification[]> => {
    const { data } = await apiClient.get<DocumentVerification[]>('/verification/documents/pending', {
      params: { skip, limit },
    });
    return data;
  },

  approveDocument: async (
    docId: number,
    updateData: DocumentVerificationUpdate
  ): Promise<DocumentVerification> => {
    const { data } = await apiClient.put<DocumentVerification>(
      `/verification/documents/${docId}/approve`,
      updateData
    );
    return data;
  },

  rejectDocument: async (
    docId: number,
    updateData: DocumentVerificationUpdate
  ): Promise<DocumentVerification> => {
    const { data } = await apiClient.put<DocumentVerification>(
      `/verification/documents/${docId}/reject`,
      updateData
    );
    return data;
  },
};

// ========== Statistical Verification ==========

export const statisticalVerificationApi = {
  getPendingStatistical: async (skip = 0, limit = 100): Promise<StatisticalVerification[]> => {
    const { data } = await apiClient.get<StatisticalVerification[]>(
      '/verification/statistical/pending',
      {
        params: { skip, limit },
      }
    );
    return data;
  },
};

// ========== Grading Workflow ==========

export const gradingApi = {
  getPendingGrading: async (skip = 0, limit = 100): Promise<GradingWorkflow[]> => {
    const { data } = await apiClient.get<GradingWorkflow[]>('/verification/grading/pending', {
      params: { skip, limit },
    });
    return data;
  },

  getGradingWorkflow: async (workflowId: number): Promise<GradingWorkflow> => {
    const { data } = await apiClient.get<GradingWorkflow>(`/verification/grading/${workflowId}`);
    return data;
  },

  approveGrading: async (
    workflowId: number,
    approvalData: ApproveGradingRequest
  ): Promise<GradingWorkflow> => {
    const { data } = await apiClient.post<GradingWorkflow>(
      `/verification/grading/${workflowId}/approve`,
      approvalData
    );
    return data;
  },

  publishGrade: async (
    workflowId: number,
    publishData: PublishGradeRequest
  ): Promise<GradingWorkflow> => {
    const { data } = await apiClient.post<GradingWorkflow>(
      `/verification/grading/${workflowId}/publish`,
      publishData
    );
    return data;
  },

  superAdminOverride: async (
    workflowId: number,
    newStatus: GradingStatus,
    notes: string
  ): Promise<GradingWorkflow> => {
    const { data } = await apiClient.post<GradingWorkflow>(
      `/verification/grading/${workflowId}/override`,
      null,
      {
        params: { new_status: newStatus, notes },
      }
    );
    return data;
  },
};

// ========== Project Verification ==========

export const projectApi = {
  getAssignedProjects: async (skip = 0, limit = 100): Promise<ProjectVerification[]> => {
    const { data } = await apiClient.get<ProjectVerification[]>('/projects/assigned', {
      params: { skip, limit },
    });
    return data;
  },

  getProject: async (projectId: number): Promise<ProjectVerificationDetail> => {
    const { data } = await apiClient.get<ProjectVerificationDetail>(`/projects/${projectId}`);
    return data;
  },

  uploadProjectImage: async (
    projectId: number,
    imageData: ProjectImageCreate
  ): Promise<ProjectImage> => {
    const { data } = await apiClient.post<ProjectImage>(
      `/projects/${projectId}/images`,
      imageData
    );
    return data;
  },

  addReviewNote: async (
    projectId: number,
    noteData: ProjectReviewNoteCreate
  ): Promise<ProjectReviewNote> => {
    const { data } = await apiClient.post<ProjectReviewNote>(
      `/projects/${projectId}/notes`,
      noteData
    );
    return data;
  },

  submitProjectRatings: async (
    projectId: number,
    updateData: ProjectVerificationUpdate
  ): Promise<ProjectVerification> => {
    const { data } = await apiClient.put<ProjectVerification>(
      `/projects/${projectId}/ratings`,
      updateData
    );
    return data;
  },

  completeProjectVerification: async (
    projectId: number,
    observations?: string
  ): Promise<ProjectVerification> => {
    const { data } = await apiClient.post<ProjectVerification>(
      `/projects/${projectId}/complete`,
      null,
      {
        params: { observations },
      }
    );
    return data;
  },
};

export default apiClient;
