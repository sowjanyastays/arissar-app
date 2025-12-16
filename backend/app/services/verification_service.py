"""
Verification and grading service
"""
from typing import Optional, List
from sqlalchemy.orm import Session
from datetime import datetime
from fastapi import HTTPException, status

from app.models.verification import (
    DocumentVerification,
    StatisticalVerification,
    GradingWorkflow,
    GradeApproval
)
from app.core.enums import (
    VerificationStatus,
    GradingStatus,
    AdminRole
)


class VerificationService:
    """Service for document and statistical verification"""

    @staticmethod
    def get_pending_documents_for_admin(
        db: Session,
        admin_id: int,
        skip: int = 0,
        limit: int = 100
    ) -> List[DocumentVerification]:
        """Get pending document verifications for admin"""
        return db.query(DocumentVerification).filter(
            DocumentVerification.status == VerificationStatus.PENDING
        ).offset(skip).limit(limit).all()

    @staticmethod
    def get_pending_statistical_for_admin(
        db: Session,
        admin_id: int,
        skip: int = 0,
        limit: int = 100
    ) -> List[StatisticalVerification]:
        """Get pending statistical verifications for admin"""
        return db.query(StatisticalVerification).filter(
            StatisticalVerification.status == VerificationStatus.PENDING
        ).offset(skip).limit(limit).all()

    @staticmethod
    def approve_document(
        db: Session,
        doc_id: int,
        admin_id: int,
        notes: Optional[str] = None
    ) -> DocumentVerification:
        """Approve document verification"""
        doc = db.query(DocumentVerification).filter(
            DocumentVerification.id == doc_id
        ).first()

        if not doc:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Document verification not found"
            )

        doc.status = VerificationStatus.APPROVED
        doc.verified_by = admin_id
        doc.verified_at = datetime.utcnow()
        doc.notes = notes

        db.commit()
        db.refresh(doc)
        return doc

    @staticmethod
    def reject_document(
        db: Session,
        doc_id: int,
        admin_id: int,
        reason: str
    ) -> DocumentVerification:
        """Reject document verification"""
        doc = db.query(DocumentVerification).filter(
            DocumentVerification.id == doc_id
        ).first()

        if not doc:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Document verification not found"
            )

        doc.status = VerificationStatus.REJECTED
        doc.verified_by = admin_id
        doc.verified_at = datetime.utcnow()
        doc.rejection_reason = reason

        db.commit()
        db.refresh(doc)
        return doc


class GradingService:
    """Service for grading workflow management"""

    # Workflow progression map
    WORKFLOW_PROGRESSION = {
        GradingStatus.NOT_STARTED: GradingStatus.DV_PENDING,
        GradingStatus.DV_PENDING: GradingStatus.DV_APPROVED,
        GradingStatus.DV_APPROVED: GradingStatus.SV_PENDING,
        GradingStatus.SV_PENDING: GradingStatus.SV_APPROVED,
        GradingStatus.SV_APPROVED: GradingStatus.PGA_PENDING,
        GradingStatus.PGA_PENDING: GradingStatus.PGA_APPROVED,
        GradingStatus.PGA_APPROVED: GradingStatus.SGA_PENDING,
        GradingStatus.SGA_PENDING: GradingStatus.SGA_APPROVED,
        GradingStatus.SGA_APPROVED: GradingStatus.FGA_PENDING,
        GradingStatus.FGA_PENDING: GradingStatus.FGA_APPROVED,
        GradingStatus.FGA_APPROVED: GradingStatus.GAP_PENDING,
        GradingStatus.GAP_PENDING: GradingStatus.PUBLISHED,
    }

    @staticmethod
    def get_pending_grading_for_admin(
        db: Session,
        admin_role: str,
        skip: int = 0,
        limit: int = 100
    ) -> List[GradingWorkflow]:
        """Get grading workflows pending at admin's level"""
        pending_status = f"{admin_role}_PENDING"

        return db.query(GradingWorkflow).filter(
            GradingWorkflow.status == pending_status
        ).offset(skip).limit(limit).all()

    @staticmethod
    def approve_grading(
        db: Session,
        workflow_id: int,
        admin_id: int,
        admin_role: str,
        grades: Optional[dict] = None,
        notes: Optional[str] = None
    ) -> GradingWorkflow:
        """
        Approve grading and move to next level.

        Args:
            db: Database session
            workflow_id: Grading workflow ID
            admin_id: Admin approving
            admin_role: Admin's role
            grades: Optional grades to submit (dict of grade_type: value)
            notes: Optional notes

        Returns:
            Updated workflow
        """
        workflow = db.query(GradingWorkflow).filter(
            GradingWorkflow.id == workflow_id
        ).first()

        if not workflow:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Grading workflow not found"
            )

        # Check if workflow is at correct level for this admin
        expected_status = f"{admin_role}_PENDING"
        if workflow.status != expected_status:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Workflow not at {admin_role} level"
            )

        # Save grades if provided
        if grades:
            if "SIA" in grades:
                workflow.grade_sia = grades["SIA"]
            if "SID" in grades:
                workflow.grade_sid = grades["SID"]
            if "SIU" in grades:
                workflow.grade_siu = grades["SIU"]
            if "SIR" in grades:
                workflow.grade_sir = grades["SIR"]
            if "SII" in grades:
                workflow.grade_sii = grades["SII"]

        # Add to approval history
        approval_entry = {
            "admin_id": admin_id,
            "admin_role": admin_role,
            "approved_at": datetime.utcnow().isoformat(),
            "notes": notes,
            "grades": grades
        }

        if workflow.approval_history is None:
            workflow.approval_history = []
        workflow.approval_history.append(approval_entry)

        # Progress workflow to next status
        current_status = workflow.status
        next_status = GradingService.WORKFLOW_PROGRESSION.get(current_status)

        if next_status:
            workflow.status = next_status

            # Set current admin if moving to next pending state
            if "PENDING" in next_status:
                workflow.current_level = next_status.replace("_PENDING", "")

        db.commit()
        db.refresh(workflow)
        return workflow

    @staticmethod
    def reject_grading(
        db: Session,
        workflow_id: int,
        admin_id: int,
        admin_role: str,
        reason: str
    ) -> GradingWorkflow:
        """Reject grading workflow"""
        workflow = db.query(GradingWorkflow).filter(
            GradingWorkflow.id == workflow_id
        ).first()

        if not workflow:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Grading workflow not found"
            )

        workflow.status = GradingStatus.REJECTED

        # Add rejection to history
        rejection_entry = {
            "admin_id": admin_id,
            "admin_role": admin_role,
            "rejected_at": datetime.utcnow().isoformat(),
            "reason": reason
        }

        if workflow.approval_history is None:
            workflow.approval_history = []
        workflow.approval_history.append(rejection_entry)

        db.commit()
        db.refresh(workflow)
        return workflow

    @staticmethod
    def publish_grade(
        db: Session,
        workflow_id: int,
        admin_id: int,
        final_grade: float,
        notes: Optional[str] = None
    ) -> GradingWorkflow:
        """Publish final grade (GAP level)"""
        workflow = db.query(GradingWorkflow).filter(
            GradingWorkflow.id == workflow_id
        ).first()

        if not workflow:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Grading workflow not found"
            )

        if workflow.status != GradingStatus.GAP_PENDING:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Workflow not ready for publishing"
            )

        workflow.final_grade = final_grade
        workflow.status = GradingStatus.PUBLISHED
        workflow.published_at = datetime.utcnow()
        workflow.published_by = admin_id

        # Add to history
        publish_entry = {
            "admin_id": admin_id,
            "admin_role": "GAP",
            "published_at": datetime.utcnow().isoformat(),
            "final_grade": final_grade,
            "notes": notes
        }

        if workflow.approval_history is None:
            workflow.approval_history = []
        workflow.approval_history.append(publish_entry)

        db.commit()
        db.refresh(workflow)
        return workflow

    @staticmethod
    def super_admin_override(
        db: Session,
        workflow_id: int,
        admin_id: int,
        new_status: GradingStatus,
        notes: str
    ) -> GradingWorkflow:
        """Super admin can override any workflow status"""
        workflow = db.query(GradingWorkflow).filter(
            GradingWorkflow.id == workflow_id
        ).first()

        if not workflow:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Grading workflow not found"
            )

        workflow.status = new_status

        # Add override to history
        override_entry = {
            "admin_id": admin_id,
            "admin_role": "SUPER_ADMIN",
            "override_at": datetime.utcnow().isoformat(),
            "new_status": new_status,
            "notes": notes
        }

        if workflow.approval_history is None:
            workflow.approval_history = []
        workflow.approval_history.append(override_entry)

        db.commit()
        db.refresh(workflow)
        return workflow
