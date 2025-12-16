// Enums
export enum AdminRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  DV = 'DV',
  SV = 'SV',
  PGA = 'PGA',
  SGA = 'SGA',
  FGA = 'FGA',
  GAP = 'GAP',
}

export enum DocumentType {
  ID_PROOF = 'ID_PROOF',
  ADDRESS_PROOF = 'ADDRESS_PROOF',
  TAX_RETURNS = 'TAX_RETURNS',
  EIGHTY_G = '80G',
  TWELVE_A = '12A',
  FINANCIAL_STATEMENTS = 'FINANCIAL_STATEMENTS',
}

export enum DocumentStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum StatisticalType {
  FUND_ALLOCATION = 'FUND_ALLOCATION',
  PROJECT_REPORTS = 'PROJECT_REPORTS',
  FINANCIAL_STATEMENTS = 'FINANCIAL_STATEMENTS',
}

export enum GradingStatus {
  NOT_STARTED = 'NOT_STARTED',
  DV_PENDING = 'DV_PENDING',
  DV_APPROVED = 'DV_APPROVED',
  DV_REJECTED = 'DV_REJECTED',
  SV_PENDING = 'SV_PENDING',
  SV_APPROVED = 'SV_APPROVED',
  SV_REJECTED = 'SV_REJECTED',
  PGA_PENDING = 'PGA_PENDING',
  PGA_APPROVED = 'PGA_APPROVED',
  PGA_REJECTED = 'PGA_REJECTED',
  SGA_PENDING = 'SGA_PENDING',
  SGA_APPROVED = 'SGA_APPROVED',
  SGA_REJECTED = 'SGA_REJECTED',
  FGA_PENDING = 'FGA_PENDING',
  FGA_APPROVED = 'FGA_APPROVED',
  FGA_REJECTED = 'FGA_REJECTED',
  GAP_PENDING = 'GAP_PENDING',
  PUBLISHED = 'PUBLISHED',
  SUPER_ADMIN_OVERRIDE = 'SUPER_ADMIN_OVERRIDE',
}

export enum EntityType {
  CSR = 'CSR',
  NGO = 'NGO',
  SIB = 'SIB',
}

export enum ProjectImageType {
  OFFICE = 'OFFICE',
  FIELD_VISIT = 'FIELD_VISIT',
  MATERIALS = 'MATERIALS',
  PROGRESS = 'PROGRESS',
  OTHER = 'OTHER',
}

export enum ProjectStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  REJECTED = 'REJECTED',
}

// Interfaces
export interface Admin {
  id: number;
  email: string;
  username: string;
  full_name: string;
  role: AdminRole;
  is_super_admin: boolean;
  is_active: boolean;
  assigned_by?: number;
  created_at: string;
  updated_at: string;
}

export interface AdminCreate {
  email: string;
  username: string;
  full_name: string;
  password: string;
  role: AdminRole;
}

export interface AdminUpdate {
  email?: string;
  username?: string;
  full_name?: string;
  password?: string;
  role?: AdminRole;
  is_active?: boolean;
}

export interface AdminLogin {
  email: string;
  password: string;
}

export interface AdminToken {
  access_token: string;
  refresh_token: string;
  token_type: string;
  admin: Admin;
}

export interface DocumentVerification {
  id: number;
  entity_id: number;
  entity_type: EntityType;
  document_type: DocumentType;
  document_url: string;
  status: DocumentStatus;
  assigned_admin_id?: number;
  verified_by_admin_id?: number;
  verification_notes?: string;
  rejection_reason?: string;
  submitted_at: string;
  verified_at?: string;
}

export interface DocumentVerificationUpdate {
  notes?: string;
  rejection_reason?: string;
}

export interface StatisticalVerification {
  id: number;
  entity_id: number;
  entity_type: EntityType;
  stat_type: StatisticalType;
  data: Record<string, any>;
  status: DocumentStatus;
  assigned_admin_id?: number;
  verified_by_admin_id?: number;
  verification_notes?: string;
  submitted_at: string;
  verified_at?: string;
}

export interface GradingWorkflow {
  id: number;
  entity_id: number;
  entity_type: EntityType;
  status: GradingStatus;
  current_level: string;
  grade_sia?: number;
  grade_sid?: number;
  grade_siu?: number;
  grade_sir?: number;
  grade_sii?: number;
  final_grade?: number;
  approval_history: any[];
  created_at: string;
  updated_at: string;
}

export interface GradeInput {
  grade_sia?: number;
  grade_sid?: number;
  grade_siu?: number;
  grade_sir?: number;
  grade_sii?: number;
}

export interface ApproveGradingRequest {
  approved: boolean;
  grades?: GradeInput;
  notes?: string;
}

export interface PublishGradeRequest {
  final_grade: number;
  notes?: string;
}

export interface ProjectVerification {
  id: number;
  project_id: string;
  entity_id: number;
  entity_type: EntityType;
  status: ProjectStatus;
  assigned_admin_id?: number;
  office_rating?: number;
  field_rating?: number;
  materials_rating?: number;
  progress_rating?: number;
  overall_rating?: number;
  admin_notes?: string;
  completed_by_admin_id?: number;
  created_at: string;
  updated_at: string;
  completed_at?: string;
}

export interface ProjectVerificationDetail extends ProjectVerification {
  images: ProjectImage[];
  notes: ProjectReviewNote[];
}

export interface ProjectVerificationUpdate {
  office_rating?: number;
  field_rating?: number;
  materials_rating?: number;
  progress_rating?: number;
  admin_notes?: string;
}

export interface ProjectImage {
  id: number;
  project_verification_id: number;
  image_type: ProjectImageType;
  image_url: string;
  image_name: string;
  caption?: string;
  uploaded_by_admin_id: number;
  uploaded_at: string;
}

export interface ProjectImageCreate {
  image_type: ProjectImageType;
  image_url: string;
  image_name: string;
  caption?: string;
}

export interface ProjectReviewNote {
  id: number;
  project_verification_id: number;
  note_type: string;
  content: string;
  created_by_admin_id: number;
  created_at: string;
}

export interface ProjectReviewNoteCreate {
  note_type: string;
  content: string;
}
