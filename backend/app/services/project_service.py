"""
Project verification service
"""
from typing import List, Optional
from sqlalchemy.orm import Session
from datetime import datetime
from fastapi import HTTPException, status

from app.models.project_verification import (
    ProjectVerification,
    ProjectImage,
    ProjectReviewNote
)
from app.core.enums import ProjectVerificationStatus


class ProjectService:
    """Service for project verification operations"""

    @staticmethod
    def get_assigned_projects(
        db: Session,
        admin_id: int,
        skip: int = 0,
        limit: int = 100
    ) -> List[ProjectVerification]:
        """Get projects assigned to admin"""
        return db.query(ProjectVerification).filter(
            ProjectVerification.assigned_admin_id == admin_id
        ).offset(skip).limit(limit).all()

    @staticmethod
    def get_project_by_id(
        db: Session,
        project_id: int
    ) -> Optional[ProjectVerification]:
        """Get project verification by ID"""
        return db.query(ProjectVerification).filter(
            ProjectVerification.id == project_id
        ).first()

    @staticmethod
    def get_project_with_details(
        db: Session,
        project_id: int
    ) -> Optional[dict]:
        """Get project with images and notes"""
        project = ProjectService.get_project_by_id(db, project_id)
        if not project:
            return None

        images = db.query(ProjectImage).filter(
            ProjectImage.verification_id == project_id
        ).all()

        notes = db.query(ProjectReviewNote).filter(
            ProjectReviewNote.verification_id == project_id
        ).all()

        return {
            "project": project,
            "images": images,
            "notes": notes
        }

    @staticmethod
    def upload_project_image(
        db: Session,
        verification_id: int,
        admin_id: int,
        image_type: str,
        image_url: str,
        image_name: Optional[str] = None,
        caption: Optional[str] = None
    ) -> ProjectImage:
        """Upload project image"""
        # Verify project exists
        project = ProjectService.get_project_by_id(db, verification_id)
        if not project:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Project verification not found"
            )

        # Create image record
        image = ProjectImage(
            verification_id=verification_id,
            image_type=image_type,
            image_url=image_url,
            image_name=image_name,
            caption=caption,
            uploaded_by=admin_id
        )

        db.add(image)
        db.commit()
        db.refresh(image)
        return image

    @staticmethod
    def add_review_note(
        db: Session,
        verification_id: int,
        admin_id: int,
        note_type: str,
        content: str
    ) -> ProjectReviewNote:
        """Add review note to project"""
        # Verify project exists
        project = ProjectService.get_project_by_id(db, verification_id)
        if not project:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Project verification not found"
            )

        # Create note
        note = ProjectReviewNote(
            verification_id=verification_id,
            admin_id=admin_id,
            note_type=note_type,
            content=content
        )

        db.add(note)
        db.commit()
        db.refresh(note)
        return note

    @staticmethod
    def submit_ratings(
        db: Session,
        project_id: int,
        admin_id: int,
        office_rating: Optional[float] = None,
        field_rating: Optional[float] = None,
        materials_rating: Optional[float] = None,
        progress_rating: Optional[float] = None,
        notes: Optional[str] = None
    ) -> ProjectVerification:
        """Submit ratings for project"""
        project = ProjectService.get_project_by_id(db, project_id)
        if not project:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Project verification not found"
            )

        # Update ratings
        if office_rating is not None:
            project.office_rating = office_rating
        if field_rating is not None:
            project.field_rating = field_rating
        if materials_rating is not None:
            project.materials_rating = materials_rating
        if progress_rating is not None:
            project.progress_rating = progress_rating

        # Calculate overall rating
        ratings = [r for r in [
            project.office_rating,
            project.field_rating,
            project.materials_rating,
            project.progress_rating
        ] if r is not None]

        if ratings:
            project.overall_rating = sum(ratings) / len(ratings)

        if notes:
            project.admin_notes = notes

        # Mark as in progress if pending
        if project.status == ProjectVerificationStatus.PENDING:
            project.status = ProjectVerificationStatus.IN_PROGRESS

        db.commit()
        db.refresh(project)
        return project

    @staticmethod
    def complete_project_verification(
        db: Session,
        project_id: int,
        admin_id: int,
        observations: Optional[str] = None
    ) -> ProjectVerification:
        """Mark project verification as complete"""
        project = ProjectService.get_project_by_id(db, project_id)
        if not project:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Project verification not found"
            )

        project.status = ProjectVerificationStatus.COMPLETED
        project.completed_at = datetime.utcnow()
        project.completed_by = admin_id

        if observations:
            project.observations = observations

        db.commit()
        db.refresh(project)
        return project
