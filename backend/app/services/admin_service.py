"""
Admin service for admin management and authentication
"""
from typing import Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from datetime import datetime

from app.models.admin import Admin
from app.schemas.admin import AdminCreate, AdminUpdate
from app.core.security import verify_password, get_password_hash


class AdminService:
    """Service for admin operations"""

    @staticmethod
    def get_admin_by_email(db: Session, email: str) -> Optional[Admin]:
        """Get admin by email"""
        return db.query(Admin).filter(Admin.email == email).first()

    @staticmethod
    def get_admin_by_id(db: Session, admin_id: int) -> Optional[Admin]:
        """Get admin by ID"""
        return db.query(Admin).filter(Admin.id == admin_id).first()

    @staticmethod
    def authenticate_admin(db: Session, email: str, password: str) -> Optional[Admin]:
        """
        Authenticate admin by email and password.

        Args:
            db: Database session
            email: Admin email
            password: Plain text password

        Returns:
            Admin object if authentication successful, None otherwise
        """
        admin = AdminService.get_admin_by_email(db, email)
        if not admin:
            return None
        if not verify_password(password, admin.hashed_password):
            return None

        # Update last login
        admin.last_login = datetime.utcnow()
        db.commit()

        return admin

    @staticmethod
    def create_admin(
        db: Session,
        admin_data: AdminCreate,
        created_by_admin_id: Optional[int] = None
    ) -> Admin:
        """
        Create a new admin.

        Args:
            db: Database session
            admin_data: Admin creation data
            created_by_admin_id: ID of admin creating this admin

        Returns:
            Created admin object

        Raises:
            HTTPException: If email or username already exists
        """
        # Check if email exists
        if AdminService.get_admin_by_email(db, admin_data.email):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )

        # Check if username exists
        existing_admin = db.query(Admin).filter(Admin.username == admin_data.username).first()
        if existing_admin:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already taken"
            )

        # Create admin
        db_admin = Admin(
            email=admin_data.email,
            username=admin_data.username,
            full_name=admin_data.full_name,
            hashed_password=get_password_hash(admin_data.password),
            role=admin_data.role,
            is_active=True,
            is_super_admin=False,  # Only set manually in DB
            assigned_by=created_by_admin_id
        )

        db.add(db_admin)
        db.commit()
        db.refresh(db_admin)
        return db_admin

    @staticmethod
    def update_admin(
        db: Session,
        admin_id: int,
        admin_data: AdminUpdate
    ) -> Optional[Admin]:
        """
        Update admin information.

        Args:
            db: Database session
            admin_id: Admin ID to update
            admin_data: Admin update data

        Returns:
            Updated admin or None if not found
        """
        admin = AdminService.get_admin_by_id(db, admin_id)
        if not admin:
            return None

        update_data = admin_data.model_dump(exclude_unset=True)

        # Hash password if updating
        if "password" in update_data:
            update_data["hashed_password"] = get_password_hash(update_data.pop("password"))

        for field, value in update_data.items():
            setattr(admin, field, value)

        db.commit()
        db.refresh(admin)
        return admin

    @staticmethod
    def list_admins(
        db: Session,
        skip: int = 0,
        limit: int = 100,
        role: Optional[str] = None
    ):
        """
        List admins with optional filtering.

        Args:
            db: Database session
            skip: Records to skip
            limit: Max records to return
            role: Filter by role

        Returns:
            List of admins
        """
        query = db.query(Admin)

        if role:
            query = query.filter(Admin.role == role)

        return query.offset(skip).limit(limit).all()

    @staticmethod
    def deactivate_admin(db: Session, admin_id: int) -> bool:
        """
        Deactivate an admin.

        Args:
            db: Database session
            admin_id: Admin ID to deactivate

        Returns:
            True if successful, False if not found
        """
        admin = AdminService.get_admin_by_id(db, admin_id)
        if not admin:
            return False

        admin.is_active = False
        db.commit()
        return True
