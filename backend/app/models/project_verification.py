"""
Project verification models with image uploads and ratings
"""
from sqlalchemy import Column, Integer, String, Text, DateTime, Enum as SQLEnum, ForeignKey, Float, JSON
from sqlalchemy.sql import func
from app.core.database import Base
from app.core.enums import ProjectVerificationStatus


class ProjectVerification(Base):
    """Project verification workflow"""
    __tablename__ = "project_verifications"

    id = Column(Integer, primary_key=True, index=True)

    # Project details
    project_name = Column(String, nullable=False)
    project_id = Column(String, unique=True, nullable=False, index=True)  # SIP code
    entity_id = Column(Integer, nullable=False)  # NGO/CSR ID
    entity_type = Column(String, nullable=False)

    # Verification status
    status = Column(SQLEnum(ProjectVerificationStatus), default=ProjectVerificationStatus.PENDING)

    # Assigned admin
    assigned_admin_id = Column(Integer, ForeignKey("admins.id"), nullable=True)

    # Ratings (1-5 or 1-10 scale)
    office_rating = Column(Float, nullable=True)
    field_rating = Column(Float, nullable=True)
    materials_rating = Column(Float, nullable=True)
    progress_rating = Column(Float, nullable=True)
    overall_rating = Column(Float, nullable=True)

    # Notes
    admin_notes = Column(Text, nullable=True)
    observations = Column(Text, nullable=True)

    # Completion
    completed_at = Column(DateTime(timezone=True), nullable=True)
    completed_by = Column(Integer, ForeignKey("admins.id"), nullable=True)

    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    def __repr__(self):
        return f"<ProjectVerification {self.project_id} - {self.status}>"


class ProjectImage(Base):
    """Images uploaded during project verification"""
    __tablename__ = "project_images"

    id = Column(Integer, primary_key=True, index=True)

    # Reference to verification
    verification_id = Column(Integer, ForeignKey("project_verifications.id"), nullable=False)

    # Image details
    image_type = Column(String, nullable=False)  # "office", "field", "materials", "progress"
    image_url = Column(String, nullable=False)  # Path to uploaded image
    image_name = Column(String, nullable=True)

    # Image metadata
    caption = Column(String, nullable=True)
    uploaded_by = Column(Integer, ForeignKey("admins.id"), nullable=False)

    # Metadata
    uploaded_at = Column(DateTime(timezone=True), server_default=func.now())

    def __repr__(self):
        return f"<ProjectImage {self.image_type} - Verification:{self.verification_id}>"


class ProjectReviewNote(Base):
    """Notes added during project review"""
    __tablename__ = "project_review_notes"

    id = Column(Integer, primary_key=True, index=True)

    # Reference to verification
    verification_id = Column(Integer, ForeignKey("project_verifications.id"), nullable=False)

    # Note details
    note_type = Column(String, nullable=False)  # "observation", "concern", "positive", "recommendation"
    content = Column(Text, nullable=False)

    # Author
    admin_id = Column(Integer, ForeignKey("admins.id"), nullable=False)

    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    def __repr__(self):
        return f"<ReviewNote {self.note_type} - Verification:{self.verification_id}>"
