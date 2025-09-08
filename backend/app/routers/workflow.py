from typing import Optional, List, Dict, Any
from fastapi import APIRouter
from pydantic import BaseModel, Field

from ..services.embeddings import ChromaVectorStore
from ..services.llm_engine import chat_completion

router = APIRouter()

# In-memory stores
WORKFLOWS: List[Dict[str, Any]] = []  # each: {id:int, name:str, graph:dict}
CHAT_LOGS: List[Dict[str, Any]] = []   # each: {id:int, workflow_id:Optional[int], user_message:str, assistant_message:str}


class RunRequest(BaseModel):
    query: str
    use_knowledge_base: bool = Field(default=True)
    embeddings_provider: str = Field(default="gemini")
    llm_provider: str = Field(default="gemini")
    system_prompt: Optional[str] = None
    use_serpapi: bool = False
    workflow_id: Optional[int] = None


def _execute_run(req: RunRequest) -> Dict[str, Any]:
    context_snippets: List[str] = []
    if req.use_knowledge_base:
        store = ChromaVectorStore()
        results = store.similarity_search(req.query, n_results=4, embeddings_provider=req.embeddings_provider)
        context_snippets = [r["text"] for r in results]

    prompt = req.query
    if context_snippets:
        prompt = "Context:\n" + "\n---\n".join(context_snippets) + "\n\nUser Query: " + req.query

    answer = chat_completion(
        prompt=prompt,
        provider=req.llm_provider,
        system_prompt=req.system_prompt,
        use_serpapi=req.use_serpapi,
    )

    log_id = len(CHAT_LOGS) + 1
    CHAT_LOGS.append(
        {
            "id": log_id,
            "workflow_id": req.workflow_id,
            "user_message": req.query,
            "assistant_message": answer,
        }
    )

    return {"response": answer, "used_context": len(context_snippets) > 0}


@router.post("/run")
def run_workflow(req: RunRequest):
    return _execute_run(req)


@router.get("/run")
def run_workflow_get(
    query: str,
    use_kb: bool = True,
    embeddings_provider: str = "gemini",
    llm_provider: str = "gemini",
    system_prompt: Optional[str] = None,
    use_serpapi: bool = False,
    workflow_id: Optional[int] = None,
):
    req = RunRequest(
        query=query,
        use_knowledge_base=use_kb,
        embeddings_provider=embeddings_provider,
        llm_provider=llm_provider,
        system_prompt=system_prompt,
        use_serpapi=use_serpapi,
        workflow_id=workflow_id,
    )
    return _execute_run(req)


class WorkflowCreate(BaseModel):
    name: str
    graph: Dict[str, Any]


@router.post("/save")
def save_workflow(body: WorkflowCreate):
    wf_id = len(WORKFLOWS) + 1
    WORKFLOWS.append({"id": wf_id, "name": body.name, "graph": body.graph})
    return {"workflow_id": wf_id}


@router.get("/chat_logs")
def list_chat_logs(limit: int = 50):
    rows = CHAT_LOGS[-limit:][::-1]
    return rows
