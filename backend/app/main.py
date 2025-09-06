from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import workflow, documents

app = FastAPI(title="AI Workflow Backend 🚀")

# ----------------------
# CORS Settings
# ----------------------
origins = [
    "http://localhost:3000",  # React dev server
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          # list of allowed origins
    allow_credentials=True,
    allow_methods=["*"],            # allow all methods (GET, POST, etc.)
    allow_headers=["*"],            # allow all headers
)

# ----------------------
# Routers
# ----------------------
app.include_router(workflow.router, prefix="/workflow", tags=["Workflow"])
app.include_router(documents.router, prefix="/documents", tags=["Documents"])

@app.get("/")
def home():
    return {"message": "Backend is running successfully ✅"}
