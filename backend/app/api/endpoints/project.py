"""
Project verification endpoints
"""
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.project import (
    ProjectVerification as ProjectSchema,
    ProjectVerificationDetail,
    ProjectVerificationUpdate,
    ProjectImage as ProjectImageSchema,
    ProjectImageCreate,
    ProjectReviewNote as ProjectNoteSchema,
    ProjectReviewNoteCreate
)
from app.services.project_service import ProjectService
from app.api.middleware.admin_auth import get_current_active_admin
from app.models.admin import Admin

router = APIRouter()


@router.get("/assigned", response_model=List[ProjectSchema])
def get_assigned_projects(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_active_admin)
):
    """Get projects assigned to current admin"""
    projects = ProjectService.get_assigned_projects(db, current_admin.id, skip, limit)
    return projects


@router.get("/{project_id}", response_model=ProjectVerificationDetail)
def get_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_active_admin)
):
    """Get project verification details with images and notes"""
    project_data = ProjectService.get_project_with_details(db, project_id)
    if not project_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project verification not found"
        )

    # Check access (admin must be assigned or super admin)
    if not current_admin.is_super_admin:
        if project_data["project"].assigned_admin_id != current_admin.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to access this project"
            )

    return {
        **project_data["project"].__dict__,
        "images": project_data["images"],
        "notes": project_data["notes"]
    }


@router.post("/{project_id}/images", response_model=ProjectImageSchema)
def upload_project_image(
    project_id: int,
    image_data: ProjectImageCreate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_active_admin)
):
    """Upload image for project verification"""
    # Verify admin has access
    project = ProjectService.get_project_by_id(db, project_id)
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project verification not found"
        )

    if not current_admin.is_super_admin:
        if project.assigned_admin_id != current_admin.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to upload images for this project"
            )

    image = ProjectService.upload_project_image(
        db,
        project_id,
        current_admin.id,
        image_data.image_type,
        image_data.image_url,
        image_data.image_name,
        image_data.caption
    )
    return image


@router.post("/{project_id}/notes", response_model=ProjectNoteSchema)
def add_review_note(
    project_id: int,
    note_data: ProjectReviewNoteCreate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_active_admin)
):
    """Add review note to project"""
    # Verify admin has access
    project = ProjectService.get_project_by_id(db, project_id)
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project verification not found"
        )

    if not current_admin.is_super_admin:
        if project.assigned_admin_id != current_admin.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to add notes to this project"
            )

    note = ProjectService.add_review_note(
        db,
        project_id,
        current_admin.id,
        note_data.note_type,
        note_data.content
    )
    return note


@router.put("/{project_id}/ratings", response_model=ProjectSchema)
def submit_project_ratings(
    project_id: int,
    update_data: ProjectVerificationUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_active_admin)
):
    """Submit ratings for project verification"""
    # Verify admin has access
    project = ProjectService.get_project_by_id(db, project_id)
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project verification not found"
        )

    if not current_admin.is_super_admin:
        if project.assigned_admin_id != current_admin.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to rate this project"
            )

    project = ProjectService.submit_ratings(
        db,
        project_id,
        current_admin.id,
        update_data.office_rating,
        update_data.field_rating,
        update_data.materials_rating,
        update_data.progress_rating,
        update_data.admin_notes
    )
    return project


@router.post("/{project_id}/complete", response_model=ProjectSchema)
def complete_project_verification(
    project_id: int,
    observations: str = None,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_active_admin)
):
    """Mark project verification as complete"""
    # Verify admin has access
    project = ProjectService.get_project_by_id(db, project_id)
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project verification not found"
        )

    if not current_admin.is_super_admin:
        if project.assigned_admin_id != current_admin.id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to complete this project"
            )

    project = ProjectService.complete_project_verification(
        db, project_id, current_admin.id, observations
    )
    return project
