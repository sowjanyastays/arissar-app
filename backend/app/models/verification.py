"""
Verification and grading models
"""
from sqlalchemy import Column, Integer, String, Text, DateTime, Enum as SQLEnum, ForeignKey, Float, JSON
from sqlalchemy.sql import func
from app.core.database import Base
from app.core.enums import (
    VerificationStatus,
    GradingStatus,
    GradeType,
    DocumentType,
    EntityType
)


class DocumentVerification(Base):
    """Track document verification for entities"""
    __tablename__ = "document_verifications"

    id = Column(Integer, primary_key=True, index=True)

    # Entity being verified
    entity_id = Column(Integer, nullable=False, index=True)
    entity_type = Column(SQLEnum(EntityType), nullable=False)

    # Document details
    document_type = Column(SQLEnum(DocumentType), nullable=False)
    document_url = Column(String, nullable=True)  # Path to uploaded document
    document_name = Column(String, nullable=True)

    # Verification info
    status = Column(SQLEnum(VerificationStatus), default=VerificationStatus.PENDING)
    verified_by = Column(Integer, ForeignKey("admins.id"), nullable=True)
    verified_at = Column(DateTime(timezone=True), nullable=True)

    # Review notes
    notes = Column(Text, nullable=True)
    rejection_reason = Column(Text, nullable=True)

    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    def __repr__(self):
        return f"<DocVerification {self.entity_type}:{self.entity_id} - {self.document_type}>"


class StatisticalVerification(Base):
    """Track statistical/financial verification"""
    __tablename__ = "statistical_verifications"

    id = Column(Integer, primary_key=True, index=True)

    # Entity being verified
    entity_id = Column(Integer, nullable=False, index=True)
    entity_type = Column(SQLEnum(EntityType), nullable=False)

    # Statistical data to verify
    verification_type = Column(String, nullable=False)  # "funds", "reports", "statements"
    data_snapshot = Column(JSON, nullable=True)  # Store data being verified

    # Verification info
    status = Column(SQLEnum(VerificationStatus), default=VerificationStatus.PENDING)
    verified_by = Column(Integer, ForeignKey("admins.id"), nullable=True)
    verified_at = Column(DateTime(timezone=True), nullable=True)

    # Review details
    notes = Column(Text, nullable=True)
    discrepancies = Column(Text, nullable=True)

    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    def __repr__(self):
        return f"<StatVerification {self.entity_type}:{self.entity_id} - {self.verification_type}>"


class GradingWorkflow(Base):
    """Track grading workflow through admin hierarchy"""
    __tablename__ = "grading_workflows"

    id = Column(Integer, primary_key=True, index=True)

    # Entity being graded
    entity_id = Column(Integer, nullable=False, index=True)
    entity_type = Column(SQLEnum(EntityType), nullable=False)

    # Workflow status
    status = Column(SQLEnum(GradingStatus), default=GradingStatus.NOT_STARTED)

    # Current assignment
    current_admin_id = Column(Integer, ForeignKey("admins.id"), nullable=True)
    current_level = Column(String, nullable=True)  # Current admin level

    # Grade values (SIA, SID, SIU, SIR, SII)
    grade_sia = Column(Float, nullable=True)
    grade_sid = Column(Float, nullable=True)
    grade_siu = Column(Float, nullable=True)
    grade_sir = Column(Float, nullable=True)
    grade_sii = Column(Float, nullable=True)
    final_grade = Column(Float, nullable=True)  # Overall grade

    # Workflow history (JSON array of approvals)
    approval_history = Column(JSON, default=[])

    # Publication
    published_at = Column(DateTime(timezone=True), nullable=True)
    published_by = Column(Integer, ForeignKey("admins.id"), nullable=True)

    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    def __repr__(self):
        return f"<GradingWorkflow {self.entity_type}:{self.entity_id} - {self.status}>"


class GradeApproval(Base):
    """Individual grade approval at each level"""
    __tablename__ = "grade_approvals"

    id = Column(Integer, primary_key=True, index=True)

    # Reference to workflow
    workflow_id = Column(Integer, ForeignKey("grading_workflows.id"), nullable=False)

    # Approval details
    admin_id = Column(Integer, ForeignKey("admins.id"), nullable=False)
    admin_level = Column(String, nullable=False)  # DV, SV, PGA, etc.

    # Grade given
    grade_type = Column(SQLEnum(GradeType), nullable=False)
    grade_value = Column(Float, nullable=False)

    # Review
    notes = Column(Text, nullable=True)
    approved = Column(Integer, default=1)  # 1=approved, 0=rejected

    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    def __repr__(self):
        return f"<GradeApproval {self.admin_level} - {self.grade_type}: {self.grade_value}>"
