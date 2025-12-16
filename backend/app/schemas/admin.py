"""
Pydantic schemas for admin system
"""
from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, Field, ConfigDict
from app.core.enums import AdminRole


# Admin schemas
class AdminBase(BaseModel):
    """Base admin schema"""
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=50)
    full_name: Optional[str] = None
    role: AdminRole


class AdminCreate(AdminBase):
    """Create new admin"""
    password: str = Field(..., min_length=8)


class AdminUpdate(BaseModel):
    """Update admin"""
    email: Optional[EmailStr] = None
    username: Optional[str] = None
    full_name: Optional[str] = None
    role: Optional[AdminRole] = None
    is_active: Optional[bool] = None
    password: Optional[str] = Field(None, min_length=8)


class Admin(AdminBase):
    """Admin response"""
    id: int
    is_active: bool
    is_super_admin: bool
    created_at: datetime
    last_login: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class AdminLogin(BaseModel):
    """Admin login"""
    email: EmailStr
    password: str


class AdminToken(BaseModel):
    """Admin authentication token"""
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    admin: Admin
