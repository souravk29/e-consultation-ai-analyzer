from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.endpoints import analysis

app = FastAPI(
    title="E-Consultation AI Analyzer API",
    description="API for sentiment analysis, topic modeling, and summarization of public comments.",
    version="1.0.0"
)

# --- Middleware ---
# Set up CORS to allow requests from our frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # The origin for our React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- API Routers ---
app.include_router(analysis.router, prefix="/api/v1", tags=["Analysis"])

@app.get("/", tags=["Root"])
async def read_root():
    return {"message": "Welcome to the E-Consultation AI Analyzer API!"}