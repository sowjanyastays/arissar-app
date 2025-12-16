# Arissar - React Native + FastAPI Full Stack Application

A modern, secure full-stack mobile application built with React Native (Expo) and FastAPI with SQL database support.

## Overview

This project consists of:
- **Frontend**: React Native mobile app built with Expo
- **Backend**: FastAPI REST API with SQLAlchemy and SQL database

## Features

### Frontend (React Native + Expo)
- File-based routing with Expo Router
- TypeScript support
- Secure token storage with expo-secure-store
- Axios API client with automatic token refresh
- Environment variable configuration

### Backend (FastAPI)
- RESTful API with automatic OpenAPI documentation
- JWT-based authentication
- Password hashing with bcrypt
- CORS support for mobile apps
- Rate limiting and security middleware
- SQLAlchemy ORM with PostgreSQL/SQLite support
- Pydantic validation for requests/responses
- Comprehensive error handling

## Project Structure

```
arissar/
├── app/                    # Expo app screens (file-based routing)
├── components/             # React components
├── constants/              # App constants
├── hooks/                  # Custom React hooks
├── services/              # API service layer
│   └── api.ts            # Axios configuration with auth
├── types/                 # TypeScript type definitions
│   └── api.ts            # API types
├── backend/               # FastAPI backend
│   ├── app/
│   │   ├── api/          # API routes and middleware
│   │   ├── core/         # Configuration and security
│   │   ├── models/       # Database models
│   │   ├── schemas/      # Pydantic schemas
│   │   ├── services/     # Business logic
│   │   └── main.py       # FastAPI app entry point
│   ├── .env              # Backend environment variables
│   └── requirements.txt  # Python dependencies
├── .env                   # Frontend environment variables
├── package.json          # Node.js dependencies
└── README.md             # This file
```

## Prerequisites

- **Node.js**: 18.x or higher
- **npm** or **yarn**
- **Python**: 3.9 or higher
- **Expo CLI**: `npm install -g expo-cli`
- **PostgreSQL** (optional, SQLite is used for development)

## Quick Start

### 1. Frontend Setup

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start the Expo development server
npm start
```

The Expo dev server will start and you can:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your phone

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
cp .env.example .env

# Start the FastAPI server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The backend will be available at:
- API: http://localhost:8000
- Interactive API Docs: http://localhost:8000/api/v1/docs
- ReDoc: http://localhost:8000/api/v1/redoc

## Environment Variables

### Frontend (.env)

```env
EXPO_PUBLIC_API_URL=http://localhost:8000/api/v1
EXPO_PUBLIC_ENV=development
EXPO_PUBLIC_APP_NAME=Arissar
```

**Note**: For testing on physical device, replace `localhost` with your computer's IP address.

### Backend (backend/.env)

```env
# Database
DATABASE_URL=sqlite:///./arissar.db  # For development
# DATABASE_URL=postgresql://user:pass@localhost:5432/arissar_db  # For production

# Security
SECRET_KEY=your-secret-key-here-minimum-32-characters
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS
BACKEND_CORS_ORIGINS=http://localhost:8081,exp://localhost:8081

# Environment
ENVIRONMENT=development
DEBUG=True
```

## API Documentation

### Authentication Endpoints

#### Register
```
POST /api/v1/auth/register
Body: {
  "email": "user@example.com",
  "username": "username",
  "password": "securepassword",
  "full_name": "Full Name"
}
```

#### Login
```
POST /api/v1/auth/login
Body: {
  "email": "user@example.com",
  "password": "securepassword"
}
Response: {
  "access_token": "...",
  "refresh_token": "...",
  "token_type": "bearer"
}
```

#### Get Current User
```
GET /api/v1/auth/me
Headers: {
  "Authorization": "Bearer {access_token}"
}
```

### Using the API Service

The frontend includes a pre-configured API service in `services/api.ts`:

```typescript
import { api } from '@/services/api';

// Register
const user = await api.auth.register({
  email: 'user@example.com',
  username: 'username',
  password: 'password',
});

// Login
const tokens = await api.auth.login('user@example.com', 'password');

// Get current user
const currentUser = await api.auth.getCurrentUser();

// Logout
await api.auth.logout();
```

## Security Features

1. **Password Hashing**: All passwords are hashed using bcrypt
2. **JWT Tokens**: Secure access and refresh tokens
3. **Token Storage**: Tokens stored securely using expo-secure-store
4. **Automatic Token Refresh**: API client automatically refreshes expired tokens
5. **CORS Protection**: Configured CORS for allowed origins
6. **Rate Limiting**: Protection against API abuse
7. **Security Headers**: Helmet-style security headers on all responses
8. **Input Validation**: Pydantic validation on all API inputs
9. **Environment Variables**: Sensitive data stored in .env files (not committed)

## Development

### Frontend Scripts

```bash
npm start          # Start Expo dev server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on web
npm run lint       # Lint code
```

### Backend Scripts

```bash
# Format code
black app/

# Lint code
flake8 app/

# Type checking
mypy app/

# Run tests
pytest

# Run with coverage
pytest --cov=app tests/
```

## Database

### Development (SQLite)
SQLite is configured by default for easy development. The database file is created automatically.

### Production (PostgreSQL)

1. Install PostgreSQL
2. Create database:
   ```sql
   CREATE DATABASE arissar_db;
   ```
3. Update `DATABASE_URL` in `backend/.env`:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/arissar_db
   ```

## Testing on Physical Device

1. **Connect to same network**: Ensure your phone and computer are on the same WiFi
2. **Find your IP**:
   - macOS: `ifconfig | grep "inet "`
   - Windows: `ipconfig`
   - Linux: `ip addr show`
3. **Update frontend .env**:
   ```
   EXPO_PUBLIC_API_URL=http://YOUR_IP:8000/api/v1
   ```
4. **Update backend .env** to include your IP in CORS origins:
   ```
   BACKEND_CORS_ORIGINS=http://YOUR_IP:8081,exp://YOUR_IP:8081
   ```
5. **Restart both servers**

## Production Deployment

### Backend

1. Set environment to production in `.env`
2. Use PostgreSQL database
3. Generate new SECRET_KEY: `openssl rand -hex 32`
4. Set up reverse proxy (nginx/Apache)
5. Configure SSL/TLS certificates
6. Use process manager (systemd, supervisor)
7. Set DEBUG=False

### Frontend

1. Build production app:
   ```bash
   eas build --platform ios
   eas build --platform android
   ```
2. Update API_URL to production backend
3. Submit to App Store/Play Store:
   ```bash
   eas submit
   ```

## Troubleshooting

### Backend won't start
- Check Python version: `python --version` (should be 3.9+)
- Verify virtual environment is activated
- Ensure all dependencies installed: `pip install -r requirements.txt`

### Frontend can't connect to backend
- Verify backend is running: http://localhost:8000/health
- Check EXPO_PUBLIC_API_URL in .env
- For physical device, use computer's IP instead of localhost
- Check CORS settings in backend/.env

### Token refresh issues
- Clear app data and login again
- Check token expiration settings
- Verify SECRET_KEY matches between sessions

## Contributing

1. Create a feature branch
2. Make your changes
3. Run linters and tests
4. Submit a pull request

## License

This project is private and proprietary.

## Support

For questions or issues, please refer to the backend/README.md for backend-specific documentation.
