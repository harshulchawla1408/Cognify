from fastapi import APIRouter, UploadFile, File, HTTPException, Form
from typing import List

from ..services.pdf_utils import extract_text_from_pdf_bytes
from ..services.embeddings import ChromaVectorStore, embed_texts

router = APIRouter()


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    embeddings_provider: str = Form(default="gemini"),
):
    content = await file.read()
    if file.content_type != "application/pdf":
        raise HTTPException(status_code=400, detail="Only PDF files are supported")

    text = extract_text_from_pdf_bytes(content)

    # Split text into chunks (simple split by paragraphs for demo)
    paragraphs = [p.strip() for p in text.split("\n") if p.strip()]
    ids = [f"{file.filename}-{i}" for i in range(len(paragraphs))]

    vectors = embed_texts(paragraphs, provider=embeddings_provider)

    store = ChromaVectorStore()
    store.add_texts(ids=ids, texts=paragraphs, metadatas=[{"filename": file.filename}] * len(ids), embeddings=vectors)

    return {"filename": file.filename, "chunks": len(paragraphs)}


@router.get("/search")
def search_documents(q: str, top_k: int = 4, provider: str = "gemini"):
    store = ChromaVectorStore()
    results = store.similarity_search(query=q, n_results=top_k, embeddings_provider=provider)
    return {"results": results}
