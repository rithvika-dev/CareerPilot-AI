from fastapi import FastAPI, status
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routes import career, skills, roadmap, projects, interview

# Initialize FastAPI App with professional metadata
app = FastAPI(
    title="CareerPilot API",
    description="AI-powered career guidance platform backend for college students. Provides intelligent Career Advice, Skill Gap Analysis, Learning Roadmaps, AI Projects, and Interview Coaching.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(career.router, prefix="/api", tags=["Career Advisor"])
app.include_router(skills.router, prefix="/api", tags=["Skill Analyzer"])
app.include_router(roadmap.router, prefix="/api", tags=["Learning Roadmap"])
app.include_router(projects.router, prefix="/api", tags=["Project Generator"])
app.include_router(interview.router, prefix="/api", tags=["Interview Coach"])

@app.get("/api/health", status_code=status.HTTP_200_OK, tags=["Health"])
async def health_check():
    """
    Simple health check endpoint to verify that the API is running.
    """
    return {
        "status": "healthy",
        "message": "CareerPilot API is running",
        "provider_configured": settings.LLM_PROVIDER
    }

# Mount static files directory to serve frontend React app in production
import os
from fastapi.staticfiles import StaticFiles

static_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "static")
if os.path.exists(static_dir):
    app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")

if __name__ == "__main__":
    import uvicorn
    # Read host and port from configuration settings
    uvicorn.run("app.main:app", host=settings.HOST, port=settings.PORT, reload=True)

