from fastapi import APIRouter
from app.services.llm_engine import run_llm
from app.services.embeddings import query_embeddings

router = APIRouter()

@router.post("/run")
def run_workflow(query: str, use_kb: bool = False):
    context = None
    if use_kb:
        docs = query_embeddings(query)
        if docs:
            context = "\n".join(docs[0])  # take top results

    response = run_llm(query, context)
    return {"query": query, "context": context, "response": response}
