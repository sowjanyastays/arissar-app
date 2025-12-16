# Arissar Admin System - Complete Setup Guide

This guide will help you set up both the backend admin system and the admin web dashboard.

## Prerequisites

- Python 3.8+ installed
- Node.js 18+ and npm installed
- Backend dependencies installed (FastAPI, SQLAlchemy, etc.)

## Part 1: Backend Setup

### 1. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Initialize Database

The admin models are already integrated into your database initialization. When you run the backend, the tables will be created automatically.

### 3. Create Super Admin Account

Run the seeding script to create the default super admin:

```bash
cd backend
python3 seed_admin.py
```

You should see:

```
✅ Super admin created successfully!

=== Login Credentials ===
Email: superadmin@arissar.com
Password: Admin@123456
Role: SUPER_ADMIN

⚠️  Please change the password after first login!
```

### 4. Start Backend Server

```bash
cd backend
uvicorn app.main:app --reload --port 8000
```

The backend API will be available at `http://localhost:8000`

**API Documentation**: `http://localhost:8000/api/v1/docs`

## Part 2: Admin Web Dashboard Setup

### 1. Install Frontend Dependencies

```bash
cd admin-web
npm install
```

### 2. Configure Environment

Create a `.env` file:

```bash
cp .env.example .env
```

The default configuration should work if your backend is running on port 8000:

```
VITE_API_URL=http://localhost:8000
```

### 3. Start Development Server

```bash
npm run dev
```

The admin dashboard will be available at `http://localhost:3001`

### 4. Login as Super Admin

1. Open `http://localhost:3001` in your browser
2. Use the credentials:
   - **Email**: `superadmin@arissar.com`
   - **Password**: `Admin@123456`

## Part 3: Using the Admin Dashboard

### Creating Additional Admins

1. Login as super admin
2. Click "Admin Management" in the sidebar
3. Click "Create Admin" button
4. Fill in the form:
   - Full Name
   - Username
   - Email
   - Password (admin will use this to login)
   - Role (DV, SV, PGA, SGA, FGA, GAP)
   - Department (optional)
   - Phone Number (optional)
5. Click "Create Admin"

### Admin Roles Explained

| Role | Full Name | Permissions |
|------|-----------|-------------|
| **SUPER_ADMIN** | Super Administrator | Full access to everything, can manage admins |
| **DV** | Document Verifier | Can verify documents (ID, address, tax, etc.) |
| **SV** | Statistical Verifier | Can verify statistical data and financial statements |
| **PGA** | Pre-Grading Approver | First level of grading workflow |
| **SGA** | Second Grading Approver | Second level of grading workflow |
| **FGA** | Final Grading Approver | Final level before publication |
| **GAP** | Grading Approval Publisher | Can publish final grades |

### Grading System Metrics

The system uses these grading metrics (each 0-100):

- **SIA** - Social Impact Accountability
- **SID** - Social Impact Disclosures
- **SIU** - Social Impact Utilization
- **SIR** - Social Impact Reporting
- **SII** - Social Impact Implementation

### Workflow Progression

#### Document Verification Flow
1. User submits documents
2. DV admin reviews and approves/rejects
3. If approved, moves to SV level (if applicable)

#### Grading Workflow
1. NOT_STARTED
2. DV_PENDING → DV_APPROVED (or DV_REJECTED)
3. SV_PENDING → SV_APPROVED (or SV_REJECTED)
4. PGA_PENDING → PGA_APPROVED
5. SGA_PENDING → SGA_APPROVED
6. FGA_PENDING → FGA_APPROVED
7. GAP_PENDING → PUBLISHED

Super Admin can override any status at any time.

#### Project Verification
1. Admin assigned to project
2. Uploads images (office, field, materials, progress)
3. Adds review notes
4. Submits ratings (0-5 for each category)
5. Marks project as complete

## Part 4: Testing the System

### Test Admin Creation

1. Login as super admin
2. Create a new DV admin:
   - Email: `dv1@arissar.com`
   - Password: `TestPassword123`
   - Role: DV
3. Logout
4. Login with the new DV admin credentials
5. Verify you only see Document Verification in sidebar

### Test Document Verification

*Note: You'll need actual data in your database to test this*

1. Login as DV admin
2. Go to Document Verification
3. Review pending documents
4. Approve or reject with notes

### Test Grading Workflow

1. Login with appropriate admin role
2. Go to Grading Workflow
3. See workflows pending at your level
4. Enter grades (SIA, SID, SIU, SIR, SII)
5. Approve to move to next level

## Part 5: Production Deployment

### Backend Production

1. Set environment variables:
```bash
export DATABASE_URL="postgresql://user:password@host/dbname"
export SECRET_KEY="your-secret-key"
export ENVIRONMENT="production"
```

2. Run migrations:
```bash
alembic upgrade head
```

3. Create super admin:
```bash
python3 seed_admin.py
```

4. Start with gunicorn:
```bash
gunicorn -w 4 -k uvicorn.workers.UvicornWorker app.main:app
```

### Frontend Production

1. Build the frontend:
```bash
cd admin-web
npm run build
```

2. Serve the `dist` folder with nginx or any static server

3. Update `.env` for production:
```
VITE_API_URL=https://api.yourdomain.com
```

## Troubleshooting

### Backend Issues

**Problem**: Super admin seed script fails
```bash
# Check if database is initialized
cd backend
python3 -c "from app.core.database import init_db; init_db()"
```

**Problem**: Admin endpoints return 404
- Verify backend is running: `http://localhost:8000/api/v1/docs`
- Check that admin routes are included in `app/main.py`

### Frontend Issues

**Problem**: Cannot connect to backend
- Check backend is running on port 8000
- Verify CORS settings in backend allow `http://localhost:3001`
- Check `VITE_API_URL` in `.env`

**Problem**: Login fails with 401
- Verify super admin was created successfully
- Check credentials are correct
- Look at backend logs for error details

**Problem**: White screen or build errors
```bash
# Clear cache and reinstall
cd admin-web
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Security Best Practices

1. **Change Default Password**: Immediately change super admin password after first login
2. **Use Strong Passwords**: Require minimum 8 characters for all admin accounts
3. **HTTPS in Production**: Always use HTTPS for production deployments
4. **Environment Variables**: Never commit `.env` files to version control
5. **Token Expiry**: Configure appropriate JWT token expiration times
6. **Regular Audits**: Review admin activity logs regularly

## Support

For issues or questions:
1. Check backend API docs: `http://localhost:8000/api/v1/docs`
2. Review browser console for frontend errors
3. Check backend terminal logs for API errors

## Next Steps

After setup, you can:
- Customize the UI theme in CSS files
- Add more admin roles as needed
- Implement email notifications for workflow changes
- Add analytics and reporting features
- Set up automated backups for admin data

---

**Setup Complete!** You now have a fully functional admin system with:
- ✅ Multi-level admin access control
- ✅ Document verification workflow
- ✅ Grading system with 5 metrics
- ✅ Project verification with ratings
- ✅ Super admin management console
