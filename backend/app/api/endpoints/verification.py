"""
Verification and grading endpoints
"""
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.verification import (
    DocumentVerification as DocVerificationSchema,
    DocumentVerificationUpdate,
    StatisticalVerification as StatVerificationSchema,
    StatisticalVerificationUpdate,
    GradingWorkflow as GradingWorkflowSchema,
    ApproveGradingRequest,
    PublishGradeRequest
)
from app.services.verification_service import VerificationService, GradingService
from app.api.middleware.admin_auth import (
    get_current_active_admin,
    get_super_admin,
    require_admin_role
)
from app.models.admin import Admin
from app.core.enums import AdminRole, GradingStatus

router = APIRouter()


# ============ Document Verification ============

@router.get("/documents/pending", response_model=List[DocVerificationSchema])
def get_pending_documents(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(require_admin_role(AdminRole.DV))
):
    """Get pending document verifications (DV level)"""
    docs = VerificationService.get_pending_documents_for_admin(
        db, current_admin.id, skip, limit
    )
    return docs


@router.put("/documents/{doc_id}/approve", response_model=DocVerificationSchema)
def approve_document(
    doc_id: int,
    update_data: DocumentVerificationUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(require_admin_role(AdminRole.DV))
):
    """Approve document verification"""
    doc = VerificationService.approve_document(
        db, doc_id, current_admin.id, update_data.notes
    )
    return doc


@router.put("/documents/{doc_id}/reject", response_model=DocVerificationSchema)
def reject_document(
    doc_id: int,
    update_data: DocumentVerificationUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(require_admin_role(AdminRole.DV))
):
    """Reject document verification"""
    if not update_data.rejection_reason:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Rejection reason required"
        )

    doc = VerificationService.reject_document(
        db, doc_id, current_admin.id, update_data.rejection_reason
    )
    return doc


# ============ Statistical Verification ============

@router.get("/statistical/pending", response_model=List[StatVerificationSchema])
def get_pending_statistical(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(require_admin_role(AdminRole.SV))
):
    """Get pending statistical verifications (SV level)"""
    stats = VerificationService.get_pending_statistical_for_admin(
        db, current_admin.id, skip, limit
    )
    return stats


# ============ Grading Workflow ============

@router.get("/grading/pending", response_model=List[GradingWorkflowSchema])
def get_pending_grading(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_active_admin)
):
    """Get grading workflows pending at admin's level"""
    workflows = GradingService.get_pending_grading_for_admin(
        db, current_admin.role.value, skip, limit
    )
    return workflows


@router.post("/grading/{workflow_id}/approve", response_model=GradingWorkflowSchema)
def approve_grading(
    workflow_id: int,
    approval_data: ApproveGradingRequest,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_active_admin)
):
    """Approve grading and move to next level"""
    if approval_data.approved:
        workflow = GradingService.approve_grading(
            db,
            workflow_id,
            current_admin.id,
            current_admin.role.value,
            approval_data.grades,
            approval_data.notes
        )
    else:
        if not approval_data.notes:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Notes required for rejection"
            )
        workflow = GradingService.reject_grading(
            db,
            workflow_id,
            current_admin.id,
            current_admin.role.value,
            approval_data.notes
        )

    return workflow


@router.post("/grading/{workflow_id}/publish", response_model=GradingWorkflowSchema)
def publish_grade(
    workflow_id: int,
    publish_data: PublishGradeRequest,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(require_admin_role(AdminRole.GAP))
):
    """Publish final grade (GAP level only)"""
    workflow = GradingService.publish_grade(
        db,
        workflow_id,
        current_admin.id,
        publish_data.final_grade,
        publish_data.notes
    )
    return workflow


@router.post("/grading/{workflow_id}/override", response_model=GradingWorkflowSchema)
def super_admin_override_grading(
    workflow_id: int,
    new_status: GradingStatus,
    notes: str,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_super_admin)
):
    """Super admin override grading status"""
    workflow = GradingService.super_admin_override(
        db, workflow_id, current_admin.id, new_status, notes
    )
    return workflow


@router.get("/grading/{workflow_id}", response_model=GradingWorkflowSchema)
def get_grading_workflow(
    workflow_id: int,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_active_admin)
):
    """Get grading workflow by ID"""
    from app.models.verification import GradingWorkflow

    workflow = db.query(GradingWorkflow).filter(
        GradingWorkflow.id == workflow_id
    ).first()

    if not workflow:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Grading workflow not found"
        )

    # Super admin can view all, others only their assigned level
    if not current_admin.is_super_admin:
        if workflow.current_level != current_admin.role.value:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Cannot access workflows at other levels"
            )

    return workflow
