# Arissar Admin Dashboard

Web-based admin dashboard for managing the Arissar platform.

## Features

- **Admin Management**: Create and manage administrator accounts with role-based access
- **Document Verification**: Review and approve submitted documents
- **Grading Workflow**: Multi-level grading system (DV → SV → PGA → SGA → FGA → GAP)
- **Project Verification**: Verify projects with image uploads and ratings
- **Role-Based Access Control**: Hierarchical admin permissions
- **Super Admin Capabilities**: Full override and management access

## Tech Stack

- **React** 18.3.1
- **TypeScript** 5.3.3
- **Vite** 5.0.11
- **React Router** 6.22.0
- **TanStack Query** (React Query) 5.17.19
- **Zustand** (State Management) 4.4.7
- **Axios** (HTTP Client) 1.6.5

## Setup Instructions

### 1. Install Dependencies

```bash
cd admin-web
npm install
```

### 2. Environment Configuration

Create a `.env` file in the `admin-web` directory:

```bash
cp .env.example .env
```

Edit `.env` and set your API URL:

```
VITE_API_URL=http://localhost:8000
```

### 3. Start Development Server

```bash
npm run dev
```

The admin dashboard will be available at `http://localhost:3001`

### 4. Build for Production

```bash
npm run build
npm run preview
```

## Default Super Admin Credentials

After running the backend seed script (`python seed_admin.py`), use these credentials to login:

- **Email**: `superadmin@arissar.com`
- **Password**: `Admin@123456`

⚠️ **Important**: Change the password after first login!

## Admin Roles

The system supports the following admin roles:

- **SUPER_ADMIN**: Full access to all features and can manage other admins
- **DV**: Document Verifier - First level of document verification
- **SV**: Statistical Verifier - Statistical data verification
- **PGA**: Pre-Grading Approver - First grading level
- **SGA**: Second Grading Approver - Second grading level
- **FGA**: Final Grading Approver - Final grading level
- **GAP**: Grading Approval Publisher - Publishes final grades

## Project Structure

```
admin-web/
├── src/
│   ├── components/      # Reusable components
│   │   └── DashboardLayout.tsx
│   ├── pages/          # Page components
│   │   ├── LoginPage.tsx
│   │   ├── DashboardHome.tsx
│   │   ├── AdminManagement.tsx
│   │   ├── DocumentVerification.tsx
│   │   ├── GradingWorkflow.tsx
│   │   └── ProjectVerification.tsx
│   ├── services/       # API services
│   │   └── api.ts
│   ├── stores/         # Zustand state stores
│   │   └── authStore.ts
│   ├── types/          # TypeScript types
│   │   └── index.ts
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── public/
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Features by Role

### Super Admin
- Create, update, and deactivate admin accounts
- Set passwords for new admins
- Assign roles and permissions
- Override any workflow at any level
- Access all verification and grading features

### Document Verifier (DV)
- Review pending document submissions
- Approve or reject documents
- Add verification notes

### Statistical Verifier (SV)
- Review statistical data submissions
- Verify financial statements and reports

### Grading Approvers (PGA, SGA, FGA, GAP)
- Review grading submissions at their respective levels
- Enter SIA, SID, SIU, SIR, SII grades
- Approve or reject grading workflows
- Add review notes
- GAP level can publish final grades

### Project Verifiers
- Rate projects on multiple criteria (office, field, materials, progress)
- Upload project images
- Add review notes
- Mark projects as complete

## API Integration

The dashboard communicates with the FastAPI backend at `/api/v1/`:

- `/admin/*` - Admin management endpoints
- `/verification/*` - Document, statistical, and grading verification
- `/projects/*` - Project verification endpoints

All requests include JWT authentication tokens stored in localStorage.

## Development Notes

- The app uses React Router for navigation
- Authentication state is managed with Zustand
- API calls are cached and managed with TanStack Query
- All forms include validation
- Responsive design works on desktop and tablet

## Troubleshooting

### Cannot connect to backend
- Ensure the FastAPI backend is running on the configured port (default: 8000)
- Check that CORS is properly configured in the backend
- Verify the `VITE_API_URL` in your `.env` file

### Login fails
- Ensure the super admin seed script has been run
- Check backend logs for authentication errors
- Verify the backend database is initialized

### 401 Unauthorized errors
- Your session may have expired - logout and login again
- Clear localStorage and try again

## License

Copyright © 2024 Arissar
