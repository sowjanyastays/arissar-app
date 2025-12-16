"""
Pydantic schemas for verification and grading
"""
from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field, ConfigDict
from app.core.enums import (
    VerificationStatus,
    GradingStatus,
    GradeType,
    DocumentType,
    EntityType
)


# Document Verification Schemas
class DocumentVerificationBase(BaseModel):
    """Base document verification schema"""
    entity_id: int
    entity_type: EntityType
    document_type: DocumentType
    document_url: Optional[str] = None
    document_name: Optional[str] = None


class DocumentVerificationCreate(DocumentVerificationBase):
    """Create document verification"""
    pass


class DocumentVerificationUpdate(BaseModel):
    """Update document verification"""
    status: Optional[VerificationStatus] = None
    notes: Optional[str] = None
    rejection_reason: Optional[str] = None


class DocumentVerification(DocumentVerificationBase):
    """Document verification response"""
    id: int
    status: VerificationStatus
    verified_by: Optional[int] = None
    verified_at: Optional[datetime] = None
    notes: Optional[str] = None
    rejection_reason: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


# Statistical Verification Schemas
class StatisticalVerificationBase(BaseModel):
    """Base statistical verification schema"""
    entity_id: int
    entity_type: EntityType
    verification_type: str
    data_snapshot: Optional[Dict[str, Any]] = None


class StatisticalVerificationCreate(StatisticalVerificationBase):
    """Create statistical verification"""
    pass


class StatisticalVerificationUpdate(BaseModel):
    """Update statistical verification"""
    status: Optional[VerificationStatus] = None
    notes: Optional[str] = None
    discrepancies: Optional[str] = None


class StatisticalVerification(StatisticalVerificationBase):
    """Statistical verification response"""
    id: int
    status: VerificationStatus
    verified_by: Optional[int] = None
    verified_at: Optional[datetime] = None
    notes: Optional[str] = None
    discrepancies: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


# Grading Schemas
class GradeApprovalCreate(BaseModel):
    """Create grade approval"""
    workflow_id: int
    grade_type: GradeType
    grade_value: float = Field(..., ge=0, le=100)
    notes: Optional[str] = None


class GradeApproval(BaseModel):
    """Grade approval response"""
    id: int
    workflow_id: int
    admin_id: int
    admin_level: str
    grade_type: GradeType
    grade_value: float
    notes: Optional[str] = None
    approved: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class GradingWorkflowCreate(BaseModel):
    """Create grading workflow"""
    entity_id: int
    entity_type: EntityType


class GradingWorkflowUpdate(BaseModel):
    """Update grading workflow"""
    status: Optional[GradingStatus] = None
    current_admin_id: Optional[int] = None
    current_level: Optional[str] = None
    grade_sia: Optional[float] = Field(None, ge=0, le=100)
    grade_sid: Optional[float] = Field(None, ge=0, le=100)
    grade_siu: Optional[float] = Field(None, ge=0, le=100)
    grade_sir: Optional[float] = Field(None, ge=0, le=100)
    grade_sii: Optional[float] = Field(None, ge=0, le=100)
    final_grade: Optional[float] = Field(None, ge=0, le=100)


class GradingWorkflow(BaseModel):
    """Grading workflow response"""
    id: int
    entity_id: int
    entity_type: EntityType
    status: GradingStatus
    current_admin_id: Optional[int] = None
    current_level: Optional[str] = None
    grade_sia: Optional[float] = None
    grade_sid: Optional[float] = None
    grade_siu: Optional[float] = None
    grade_sir: Optional[float] = None
    grade_sii: Optional[float] = None
    final_grade: Optional[float] = None
    approval_history: List[Dict[str, Any]] = []
    published_at: Optional[datetime] = None
    published_by: Optional[int] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class ApproveGradingRequest(BaseModel):
    """Request to approve/reject grading at current level"""
    approved: bool
    notes: Optional[str] = None
    grades: Optional[Dict[str, float]] = None  # {"SIA": 85.5, "SID": 90.0}


class PublishGradeRequest(BaseModel):
    """Request to publish final grade"""
    final_grade: float = Field(..., ge=0, le=100)
    notes: Optional[str] = None
