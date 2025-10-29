from fastapi import FastAPI, APIRouter
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="SAP API")

# ✅ Locked-down CORS configuration
ALLOWED = [
    "http://localhost:5173",                  # local dev dashboard
    "https://sap-dashboard.onrender.com"      # your deployed frontend
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

api = APIRouter()

@api.get("/health")
def health():
    return {"status": "ok"}

app.include_router(api, prefix="/api/v1")
