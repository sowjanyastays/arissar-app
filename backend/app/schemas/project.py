"""
Pydantic schemas for project verification
"""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field, ConfigDict
from app.core.enums import ProjectVerificationStatus


# Project Verification Schemas
class ProjectVerificationCreate(BaseModel):
    """Create project verification"""
    project_name: str
    project_id: str  # SIP code
    entity_id: int
    entity_type: str  # "NGO" or "CSR"


class ProjectVerificationUpdate(BaseModel):
    """Update project verification"""
    status: Optional[ProjectVerificationStatus] = None
    office_rating: Optional[float] = Field(None, ge=0, le=10)
    field_rating: Optional[float] = Field(None, ge=0, le=10)
    materials_rating: Optional[float] = Field(None, ge=0, le=10)
    progress_rating: Optional[float] = Field(None, ge=0, le=10)
    overall_rating: Optional[float] = Field(None, ge=0, le=10)
    admin_notes: Optional[str] = None
    observations: Optional[str] = None


class ProjectVerification(BaseModel):
    """Project verification response"""
    id: int
    project_name: str
    project_id: str
    entity_id: int
    entity_type: str
    status: ProjectVerificationStatus
    assigned_admin_id: Optional[int] = None
    office_rating: Optional[float] = None
    field_rating: Optional[float] = None
    materials_rating: Optional[float] = None
    progress_rating: Optional[float] = None
    overall_rating: Optional[float] = None
    admin_notes: Optional[str] = None
    observations: Optional[str] = None
    completed_at: Optional[datetime] = None
    completed_by: Optional[int] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


# Project Image Schemas
class ProjectImageCreate(BaseModel):
    """Upload project image"""
    verification_id: int
    image_type: str  # "office", "field", "materials", "progress"
    image_url: str
    image_name: Optional[str] = None
    caption: Optional[str] = None


class ProjectImage(BaseModel):
    """Project image response"""
    id: int
    verification_id: int
    image_type: str
    image_url: str
    image_name: Optional[str] = None
    caption: Optional[str] = None
    uploaded_by: int
    uploaded_at: datetime

    model_config = ConfigDict(from_attributes=True)


# Project Review Note Schemas
class ProjectReviewNoteCreate(BaseModel):
    """Add review note"""
    verification_id: int
    note_type: str  # "observation", "concern", "positive", "recommendation"
    content: str


class ProjectReviewNote(BaseModel):
    """Review note response"""
    id: int
    verification_id: int
    note_type: str
    content: str
    admin_id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


# Combined response with images and notes
class ProjectVerificationDetail(ProjectVerification):
    """Project verification with images and notes"""
    images: List[ProjectImage] = []
    notes: List[ProjectReviewNote] = []
