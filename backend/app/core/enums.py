"""
Enums for admin verification and grading system
"""
from enum import Enum


class AdminRole(str, Enum):
    """Admin role hierarchy: DV → SV → PGA → SGA → FGA → GAP"""
    SUPER_ADMIN = "SUPER_ADMIN"  # Can view/override everything
    DV = "DV"   # Document Verifier
    SV = "SV"   # Statistical Verifier
    PGA = "PGA"  # Pre-Grading Approver
    SGA = "SGA"  # Second Grading Approver
    FGA = "FGA"  # Final Grading Approver
    GAP = "GAP"  # Grading Approval Publisher


class VerificationStatus(str, Enum):
    """Document/Statistical verification status"""
    PENDING = "PENDING"
    IN_REVIEW = "IN_REVIEW"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"
    NEEDS_CLARIFICATION = "NEEDS_CLARIFICATION"


class GradingStatus(str, Enum):
    """Grading workflow status"""
    NOT_STARTED = "NOT_STARTED"
    DV_PENDING = "DV_PENDING"
    DV_APPROVED = "DV_APPROVED"
    SV_PENDING = "SV_PENDING"
    SV_APPROVED = "SV_APPROVED"
    PGA_PENDING = "PGA_PENDING"
    PGA_APPROVED = "PGA_APPROVED"
    SGA_PENDING = "SGA_PENDING"
    SGA_APPROVED = "SGA_APPROVED"
    FGA_PENDING = "FGA_PENDING"
    FGA_APPROVED = "FGA_APPROVED"
    GAP_PENDING = "GAP_PENDING"
    PUBLISHED = "PUBLISHED"
    REJECTED = "REJECTED"


class GradeType(str, Enum):
    """Grading categories"""
    SIA = "SIA"  # Social Impact Assessment
    SID = "SID"  # Social Impact Delivery
    SIU = "SIU"  # Social Impact Utilization
    SIR = "SIR"  # Social Impact Results
    SII = "SII"  # Social Impact Improvement


class DocumentType(str, Enum):
    """Types of documents for verification"""
    ID_PROOF = "ID_PROOF"
    ADDRESS_PROOF = "ADDRESS_PROOF"
    TAX_RETURN = "TAX_RETURN"
    CERTIFICATE_80G = "CERTIFICATE_80G"
    CERTIFICATE_12A = "CERTIFICATE_12A"
    FINANCIAL_STATEMENT = "FINANCIAL_STATEMENT"
    REGISTRATION = "REGISTRATION"
    PAN = "PAN"
    OTHER = "OTHER"


class ProjectVerificationStatus(str, Enum):
    """Project verification workflow status"""
    PENDING = "PENDING"
    IN_PROGRESS = "IN_PROGRESS"
    COMPLETED = "COMPLETED"
    REJECTED = "REJECTED"


class EntityType(str, Enum):
    """Entity being graded"""
    CSR = "CSR"
    NGO = "NGO"
    SIB = "SIB"
