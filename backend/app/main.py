from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .routers import documents, workflow

app = FastAPI(title="Cognify Backend", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ALLOW_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(documents.router, prefix="/api/documents", tags=["documents"]) 
app.include_router(workflow.router, prefix="/api/workflow", tags=["workflow"]) 


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}
