"""
Main FastAPI application entry point.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi.errors import RateLimitExceeded

from app.core.config import settings
from app.core.database import init_db
from app.api.endpoints import auth, users
from app.api.middleware.security import (
    SecurityHeadersMiddleware,
    RequestLoggingMiddleware,
    limiter,
    rate_limit_exceeded_handler
)

# Initialize FastAPI app
app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description=settings.DESCRIPTION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url=f"{settings.API_V1_STR}/docs",
    redoc_url=f"{settings.API_V1_STR}/redoc",
)

# Add rate limiter state
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, rate_limit_exceeded_handler)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["X-Process-Time"],
)

# Add custom security middleware
app.add_middleware(SecurityHeadersMiddleware)
if settings.DEBUG:
    app.add_middleware(RequestLoggingMiddleware)


# Include routers
app.include_router(
    auth.router,
    prefix=f"{settings.API_V1_STR}/auth",
    tags=["authentication"]
)

app.include_router(
    users.router,
    prefix=f"{settings.API_V1_STR}/users",
    tags=["users"]
)

# Admin routes
from app.api.endpoints import admin, verification, project

app.include_router(
    admin.router,
    prefix=f"{settings.API_V1_STR}/admin",
    tags=["admin"]
)

app.include_router(
    verification.router,
    prefix=f"{settings.API_V1_STR}/verification",
    tags=["verification"]
)

app.include_router(
    project.router,
    prefix=f"{settings.API_V1_STR}/projects",
    tags=["projects"]
)


@app.on_event("startup")
async def startup_event():
    """
    Initialize database and other startup tasks.
    """
    print("Starting up...")
    init_db()
    print(f"Database initialized at: {settings.DATABASE_URL}")


@app.on_event("shutdown")
async def shutdown_event():
    """
    Cleanup tasks on shutdown.
    """
    print("Shutting down...")


@app.get("/")
async def root():
    """
    Root endpoint to check if API is running.
    """
    return {
        "message": "Welcome to Arissar API",
        "version": settings.VERSION,
        "docs": f"{settings.API_V1_STR}/docs",
    }


@app.get("/health")
@limiter.limit(f"{settings.RATE_LIMIT_PER_MINUTE}/minute")
async def health_check():
    """
    Health check endpoint for monitoring.
    """
    return {
        "status": "healthy",
        "environment": settings.ENVIRONMENT,
    }
