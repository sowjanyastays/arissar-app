"""
Admin management endpoints
"""
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import create_access_token, create_refresh_token
from app.schemas.admin import (
    Admin as AdminSchema,
    AdminCreate,
    AdminUpdate,
    AdminLogin,
    AdminToken
)
from app.services.admin_service import AdminService
from app.api.middleware.admin_auth import (
    get_current_active_admin,
    get_super_admin
)
from app.models.admin import Admin

router = APIRouter()


@router.post("/login", response_model=AdminToken)
def admin_login(
    login_data: AdminLogin,
    db: Session = Depends(get_db)
):
    """Admin login"""
    admin = AdminService.authenticate_admin(db, login_data.email, login_data.password)
    if not admin:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )

    if not admin.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin account is inactive"
        )

    access_token = create_access_token(subject=admin.id)
    refresh_token = create_refresh_token(subject=admin.id)

    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "admin": admin
    }


@router.post("/", response_model=AdminSchema, status_code=status.HTTP_201_CREATED)
def create_admin(
    admin_data: AdminCreate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_super_admin)
):
    """Create new admin (super admin only)"""
    admin = AdminService.create_admin(db, admin_data, current_admin.id)
    return admin


@router.get("/", response_model=List[AdminSchema])
def list_admins(
    skip: int = 0,
    limit: int = 100,
    role: Optional[str] = None,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_super_admin)
):
    """List all admins (super admin only)"""
    admins = AdminService.list_admins(db, skip, limit, role)
    return admins


@router.get("/me", response_model=AdminSchema)
def get_current_admin_info(
    current_admin: Admin = Depends(get_current_active_admin)
):
    """Get current admin info"""
    return current_admin


@router.get("/{admin_id}", response_model=AdminSchema)
def get_admin(
    admin_id: int,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_super_admin)
):
    """Get admin by ID (super admin only)"""
    admin = AdminService.get_admin_by_id(db, admin_id)
    if not admin:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Admin not found"
        )
    return admin


@router.put("/{admin_id}", response_model=AdminSchema)
def update_admin(
    admin_id: int,
    admin_data: AdminUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_super_admin)
):
    """Update admin (super admin only)"""
    admin = AdminService.update_admin(db, admin_id, admin_data)
    if not admin:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Admin not found"
        )
    return admin


@router.delete("/{admin_id}", status_code=status.HTTP_204_NO_CONTENT)
def deactivate_admin(
    admin_id: int,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_super_admin)
):
    """Deactivate admin (super admin only)"""
    success = AdminService.deactivate_admin(db, admin_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Admin not found"
        )
    return None
