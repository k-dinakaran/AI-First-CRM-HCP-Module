from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import auth, interaction
from app.db.database import Base, engine

# Import all models BEFORE creating tables (required for foreign keys to work)
from app.models.user import User
from app.models.hcp import HCP
from app.models.interaction import Interaction
from app.models.product import Product
from app.models.material_shared import MaterialShared

app = FastAPI(title="AI-First CRM Backend", version="1.0.0")

# ===============================
# CORS (for React frontend)
# ===============================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change to frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===============================
# Database Initialization
# ===============================
@app.on_event("startup")
def startup_event():
    print("🚀 Starting AI CRM Backend...")
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables ensured.")

# ===============================
# Routes
# ===============================
app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(interaction.router, prefix="/interaction", tags=["Interaction"])

# ===============================
# Health Check Endpoint
# ===============================
@app.get("/")
def root():
    return {"status": "AI CRM Backend is running"}