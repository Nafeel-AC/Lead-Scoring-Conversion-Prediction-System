from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import leads_router, scoring_router, email_router

app = FastAPI(
    title="Lead Scoring & Conversion Prediction API",
    description="AI-powered lead scoring with ML predictions and personalized email generation",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(leads_router)
app.include_router(scoring_router)
app.include_router(email_router)


@app.get("/")
async def root():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "service": "Lead Scoring API",
        "version": "1.0.0"
    }


@app.get("/api/health")
async def health_check():
    """API health check."""
    return {"status": "ok"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
