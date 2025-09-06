from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.db_models import Document, Base, engine
from app.services.pdf_utils import extract_text_from_pdf
from app.services.embeddings import store_embeddings

router = APIRouter()

Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/upload")
async def upload_doc(file: UploadFile = File(...), db: Session = Depends(get_db)):
    file_bytes = await file.read()
    text = extract_text_from_pdf(file_bytes)

    # Save metadata in DB
    doc = Document(filename=file.filename, metadata=f"Length: {len(text)} chars")
    db.add(doc)
    db.commit()
    db.refresh(doc)

    # Store embeddings in Chroma
    store_embeddings(str(doc.id), text)

    return {"doc_id": doc.id, "filename": file.filename, "preview": text[:300]}
