# Arissar Backend API

FastAPI backend for the Arissar mobile application with SQL database support.

## Features

- **FastAPI Framework**: Modern, fast, and async Python web framework
- **SQLAlchemy ORM**: Powerful database ORM with support for PostgreSQL, SQLite, and more
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt password hashing for security
- **CORS Support**: Configured for React Native mobile app
- **Rate Limiting**: Protection against API abuse
- **Security Middleware**: Security headers similar to helmet.js
- **Input Validation**: Pydantic schemas for request/response validation
- **Auto-generated Docs**: Interactive API documentation with Swagger UI

## Project Structure

```
backend/
├── app/
│   ├── api/
│   │   ├── endpoints/      # API route handlers
│   │   │   ├── auth.py     # Authentication endpoints
│   │   │   └── users.py    # User management endpoints
│   │   ├── middleware/     # Custom middleware
│   │   └── dependencies.py # Dependency injection
│   ├── core/              # Core configuration
│   │   ├── config.py      # Settings management
│   │   ├── database.py    # Database configuration
│   │   └── security.py    # Security utilities
│   ├── models/            # SQLAlchemy models
│   │   └── user.py        # User model
│   ├── schemas/           # Pydantic schemas
│   │   └── user.py        # User schemas
│   ├── services/          # Business logic
│   │   └── auth.py        # Auth service
│   └── main.py            # Application entry point
├── tests/                 # Test files
├── .env                   # Environment variables
├── .env.example          # Environment variables template
└── requirements.txt       # Python dependencies
```

## Setup Instructions

### Prerequisites

- Python 3.9 or higher
- pip (Python package manager)

### Installation

1. **Create a virtual environment**:
   ```bash
   cd backend
   python -m venv venv
   ```

2. **Activate the virtual environment**:
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and configure your settings. Important variables:
   - `DATABASE_URL`: Database connection string
   - `SECRET_KEY`: Secret key for JWT (already generated for dev)

### Running the Server

**Development mode** (with auto-reload):
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Production mode**:
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

The API will be available at:
- API: http://localhost:8000
- Interactive Docs: http://localhost:8000/api/v1/docs
- ReDoc: http://localhost:8000/api/v1/redoc

## API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login and get access token
- `GET /api/v1/auth/me` - Get current user info (requires auth)
- `POST /api/v1/auth/refresh` - Refresh access token (requires auth)

### Users

- `GET /api/v1/users/` - Get all users (superuser only)
- `GET /api/v1/users/{user_id}` - Get user by ID
- `PUT /api/v1/users/{user_id}` - Update user
- `DELETE /api/v1/users/{user_id}` - Delete user (superuser only)

### Health Check

- `GET /health` - Health check endpoint

## Database

### Using SQLite (Development)

SQLite is configured by default for development. The database file will be created automatically at `./arissar.db`.

### Using PostgreSQL (Production)

1. Install PostgreSQL
2. Create a database:
   ```sql
   CREATE DATABASE arissar_db;
   ```
3. Update `DATABASE_URL` in `.env`:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/arissar_db
   ```

### Database Migrations

The database tables are created automatically when you start the server. For production, consider using Alembic for migrations:

```bash
# Initialize Alembic (if not done)
alembic init alembic

# Create a migration
alembic revision --autogenerate -m "Initial migration"

# Apply migrations
alembic upgrade head
```

## Security Best Practices

1. **Environment Variables**: Never commit `.env` files to version control
2. **Secret Key**: Generate a new secret key for production using:
   ```bash
   openssl rand -hex 32
   ```
3. **HTTPS**: Always use HTTPS in production
4. **CORS**: Update `BACKEND_CORS_ORIGINS` in `.env` with your production URLs
5. **Rate Limiting**: Adjust rate limits based on your needs
6. **Database**: Use PostgreSQL in production, not SQLite

## Testing

Run tests with pytest:
```bash
pytest
```

Run tests with coverage:
```bash
pytest --cov=app tests/
```

## Development

### Code Formatting

Format code with Black:
```bash
black app/
```

### Linting

Lint code with flake8:
```bash
flake8 app/
```

### Type Checking

Check types with mypy:
```bash
mypy app/
```

## Deployment

For production deployment:

1. Set `ENVIRONMENT=production` in `.env`
2. Set `DEBUG=False`
3. Use a production database (PostgreSQL)
4. Use a process manager (systemd, supervisor, etc.)
5. Set up reverse proxy (nginx, Apache)
6. Configure SSL/TLS certificates
7. Set up monitoring and logging

## Support

For issues and questions, please refer to the main project documentation.
