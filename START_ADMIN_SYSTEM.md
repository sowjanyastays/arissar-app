# 🚀 Quick Start Guide - Admin System

## ✅ Super Admin Account Created!

Your super admin account is ready:

```
Email: superadmin@arissar.com
Password: Admin@123456
```

⚠️ **Change this password after first login!**

---

## 🎯 Start the Admin System (2 Steps)

### Step 1: Start Backend Server

Open a terminal and run:

```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

The backend will start at: **http://localhost:8000**

API Docs available at: **http://localhost:8000/api/v1/docs**

### Step 2: Start Admin Dashboard

Open a **NEW** terminal and run:

```bash
cd admin-web
npm install  # Only needed first time
npm run dev
```

The admin dashboard will start at: **http://localhost:3001**

---

## 🎉 You're Ready!

1. Open **http://localhost:3001** in your browser
2. Login with the super admin credentials above
3. Start creating other admin accounts!

---

## 📝 What You Can Do

### As Super Admin:

✅ **Create Admin Accounts**
- Go to "Admin Management"
- Click "Create Admin"
- Set their email, username, password, role
- They can login with those credentials

✅ **Assign Roles**
- **DV** - Document Verifier
- **SV** - Statistical Verifier
- **PGA, SGA, FGA** - Grading Approvers
- **GAP** - Grading Publisher

✅ **Manage Verifications**
- Review documents
- Process grading workflows
- Verify projects

---

## 🔧 Troubleshooting

**Backend won't start?**
```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
```

**Frontend won't start?**
```bash
cd admin-web
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Can't login?**
- Make sure backend is running (http://localhost:8000)
- Check credentials are correct
- Look at browser console (F12) for errors

---

## 📚 Full Documentation

- Admin Web Dashboard: `admin-web/README.md`
- Complete Setup Guide: `ADMIN_SETUP_GUIDE.md`
- Backend API Docs: http://localhost:8000/api/v1/docs (when running)

---

**Need Help?** Check the console logs in both terminals for error messages.
