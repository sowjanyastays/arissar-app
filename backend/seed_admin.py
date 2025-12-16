"""
Seed script to create initial super admin account.
Run this once to create a super admin for testing.

Usage:
    python seed_admin.py
"""
from sqlalchemy.orm import Session
from app.core.database import SessionLocal, engine, Base
from app.models.admin import Admin
from app.core.enums import AdminRole
from app.core.security import get_password_hash

def create_super_admin():
    """Create default super admin account"""
    db = SessionLocal()

    try:
        # Check if super admin already exists
        existing_admin = db.query(Admin).filter(
            Admin.email == "superadmin@arissar.com"
        ).first()

        if existing_admin:
            print("Super admin already exists!")
            print(f"Email: {existing_admin.email}")
            print(f"Username: {existing_admin.username}")
            return

        # Create super admin
        super_admin = Admin(
            email="superadmin@arissar.com",
            username="superadmin",
            full_name="Super Administrator",
            hashed_password=get_password_hash("Admin@123456"),
            role=AdminRole.SUPER_ADMIN,
            is_super_admin=True,
            is_active=True
        )

        db.add(super_admin)
        db.commit()
        db.refresh(super_admin)

        print("✅ Super admin created successfully!")
        print("\n=== Login Credentials ===")
        print(f"Email: superadmin@arissar.com")
        print(f"Password: Admin@123456")
        print(f"Role: {super_admin.role.value}")
        print("\n⚠️  Please change the password after first login!")

    except Exception as e:
        print(f"❌ Error creating super admin: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    # Ensure tables exist
    Base.metadata.create_all(bind=engine)
    print("Creating super admin account...\n")
    create_super_admin()
