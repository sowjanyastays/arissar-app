"""
Admin user models for verification and grading system
"""
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Enum as SQLEnum
from sqlalchemy.sql import func
from app.core.database import Base
from app.core.enums import AdminRole


class Admin(Base):
    """Admin user with role-based access"""
    __tablename__ = "admins"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    username = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String, nullable=True)

    # Role in admin hierarchy
    role = Column(SQLEnum(AdminRole), nullable=False)

    # Status
    is_active = Column(Boolean, default=True)
    is_super_admin = Column(Boolean, default=False)

    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    last_login = Column(DateTime(timezone=True), nullable=True)

    # Assignment info
    assigned_by = Column(Integer, nullable=True)  # Admin ID who assigned this admin

    def __repr__(self):
        return f"<Admin {self.username} - {self.role}>"
