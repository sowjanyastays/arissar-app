"""
Admin authentication and role-based access control middleware
"""
from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from jose import JWTError

from app.core.database import get_db
from app.core.security import decode_token
from app.models.admin import Admin
from app.core.enums import AdminRole

security = HTTPBearer()


def get_current_admin(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
) -> Admin:
    """
    Get current authenticated admin from JWT token.

    Args:
        credentials: HTTP Bearer token
        db: Database session

    Returns:
        Current admin

    Raises:
        HTTPException: If token invalid or admin not found
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate admin credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        token = credentials.credentials
        payload = decode_token(token)
        if payload is None:
            raise credentials_exception

        admin_id: Optional[int] = payload.get("sub")
        if admin_id is None:
            raise credentials_exception

    except JWTError:
        raise credentials_exception

    admin = db.query(Admin).filter(Admin.id == int(admin_id)).first()
    if admin is None:
        raise credentials_exception

    return admin


def get_current_active_admin(
    current_admin: Admin = Depends(get_current_admin)
) -> Admin:
    """
    Ensure admin is active.

    Args:
        current_admin: Current authenticated admin

    Returns:
        Active admin

    Raises:
        HTTPException: If admin is inactive
    """
    if not current_admin.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Inactive admin account"
        )
    return current_admin


def get_super_admin(
    current_admin: Admin = Depends(get_current_active_admin)
) -> Admin:
    """
    Require super admin access.

    Args:
        current_admin: Current admin

    Returns:
        Super admin

    Raises:
        HTTPException: If not super admin
    """
    if not current_admin.is_super_admin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Super admin access required"
        )
    return current_admin


def require_admin_role(required_role: AdminRole):
    """
    Dependency factory to require specific admin role.

    Args:
        required_role: Required admin role

    Returns:
        Dependency function
    """
    def role_checker(current_admin: Admin = Depends(get_current_active_admin)) -> Admin:
        # Super admin can access everything
        if current_admin.is_super_admin:
            return current_admin

        # Check if admin has required role
        if current_admin.role != required_role:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Admin role {required_role} required"
            )
        return current_admin

    return role_checker


def require_admin_level(min_level: str):
    """
    Require admin to be at or above certain level in hierarchy.
    Hierarchy: DV → SV → PGA → SGA → FGA → GAP

    Args:
        min_level: Minimum required level

    Returns:
        Dependency function
    """
    hierarchy = ["DV", "SV", "PGA", "SGA", "FGA", "GAP"]

    def level_checker(current_admin: Admin = Depends(get_current_active_admin)) -> Admin:
        # Super admin can access everything
        if current_admin.is_super_admin:
            return current_admin

        # Check level
        try:
            admin_level_index = hierarchy.index(current_admin.role.value)
            required_level_index = hierarchy.index(min_level)

            if admin_level_index < required_level_index:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail=f"Insufficient admin level (requires {min_level} or above)"
                )
        except ValueError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid admin level"
            )

        return current_admin

    return level_checker


def can_access_item(admin: Admin, item_admin_level: str) -> bool:
    """
    Check if admin can access items assigned to a specific level.

    Args:
        admin: Admin attempting access
        item_admin_level: Level the item is assigned to

    Returns:
        True if admin can access, False otherwise
    """
    # Super admin can access everything
    if admin.is_super_admin:
        return True

    # Admin can only access items at their level
    return admin.role.value == item_admin_level
